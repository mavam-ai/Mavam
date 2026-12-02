"use client";
import * as React from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  Columns3,
  X,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Checkbox } from "./ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { InfoTip, Modal } from "./presentation";
import { SelectField, type Choice } from "./controls";

export function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
  sizes = [10, 25, 50, 100],
  summary,
}: {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (p: number) => void;
  onPageSizeChange?: (n: number) => void;
  sizes?: readonly number[];
  summary?: React.ReactNode;
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize)),
    current = Math.min(Math.max(1, page), pages);
  const actions = [
    { key: "First", to: 1, icon: ChevronFirst, off: current === 1 },
    { key: "Previous", to: current - 1, icon: ChevronLeft, off: current === 1 },
    {
      key: "Next",
      to: current + 1,
      icon: ChevronRight,
      off: current === pages,
    },
    { key: "Last", to: pages, icon: ChevronLast, off: current === pages },
  ];
  const buttons = actions.map((a) => (
    <Button
      key={a.key}
      variant="ghost"
      size={28}
      disabled={a.off}
      aria-label={a.key + " page"}
      onClick={() => onPageChange(a.to)}
    >
      <a.icon />
    </Button>
  ));
  return (
    <nav className="mv-pager" aria-label="Pagination">
      <div className="mv-row">
        {buttons.slice(0, 2)}
        <span aria-live="polite">
          {current} / {pages}
        </span>
        {buttons.slice(2)}
        {summary}
      </div>
      {onPageSizeChange && (
        <SelectField
          size={28}
          prepend
          label="Rows per page"
          options={[...new Set([...sizes, pageSize])]
            .sort((a, b) => a - b)
            .map((n) => ({ value: String(n), label: String(n) }))}
          value={String(pageSize)}
          onValueChange={(v) => onPageSizeChange(Number(v))}
          disabled={total < Math.min(...sizes)}
        />
      )}
    </nav>
  );
}
export type Column<T> = {
  id: string;
  label: string;
  render: (row: T) => React.ReactNode;
  sortValue?: (row: T) => string | number;
  numeric?: boolean;
  help?: string;
  width?: number;
  total?: (filtered: readonly T[]) => React.ReactNode;
};
export type TableAction<T> = {
  label: string;
  run: (rows: readonly T[]) => void;
  disabled?: (rows: readonly T[]) => boolean;
};
export type DataTableProps<T> = {
  label: string;
  rows: readonly T[];
  columns: readonly Column<T>[];
  getRowId: (row: T) => string;
  actions?: readonly TableAction<T>[];
  onSelectionChange?: (ids: string[]) => void;
  freezeFirst?: boolean;
  resize?: boolean;
  layout?: "fixed" | "full";
  pageSizes?: readonly number[];
  initialPageSize?: number;
  showTotals?: boolean;
  summary?: React.ReactNode;
  empty?: React.ReactNode;
  maxHeight?: React.CSSProperties["maxHeight"];
};
export function DataTable<T>({
  label,
  rows,
  columns,
  getRowId,
  actions,
  onSelectionChange,
  freezeFirst = false,
  resize = false,
  layout = "fixed",
  pageSizes = [10, 25, 50, 100],
  initialPageSize = 25,
  showTotals,
  summary,
  empty = "No results",
  maxHeight = "65vh",
}: DataTableProps<T>) {
  const [page, setPage] = React.useState(1),
    [size, setSize] = React.useState(initialPageSize),
    [sort, setSort] = React.useState<{ key: string; direction: 1 | -1 } | null>(
      null,
    ),
    [ids, setIds] = React.useState<Set<string>>(() => new Set()),
    [widths, setWidths] = React.useState<Record<string, number>>({});
  const scroller = React.useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = React.useState(false);
  React.useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    function update() {
      if (el) setOverflows(el.scrollWidth > el.clientWidth + 1);
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, []);
  const frozen = layout === "full" && freezeFirst && overflows;
  const sortable = columns.find((c) => c.id === sort?.key)?.sortValue;
  const ordered = React.useMemo(
    () =>
      !sort || !sortable
        ? rows
        : [...rows].sort((a, b) => {
            const x = sortable(a),
              y = sortable(b);
            return (
              sort.direction *
              (typeof x === "number" && typeof y === "number"
                ? x - y
                : String(x).localeCompare(String(y), undefined, {
                    numeric: true,
                  }))
            );
          }),
    [rows, sort, sortable],
  );
  const current = Math.max(1, Math.min(page, Math.ceil(ordered.length / size))),
    slice = ordered.slice((current - 1) * size, current * size);
  const selected = rows.filter((row) => ids.has(getRowId(row))),
    selectable = !!actions || !!onSelectionChange;
  function select(next: Set<string>) {
    const list = rows.map(getRowId).filter((id) => next.has(id));
    setIds(new Set(list));
    onSelectionChange?.(list);
  }
  function toggle(batch: readonly T[], checked: boolean) {
    const next = new Set(ids);
    for (const r of batch) {
      if (checked) next.add(getRowId(r));
      else next.delete(getRowId(r));
    }
    select(next);
  }
  function cycle(key: string) {
    setPage(1);
    setSort((old) =>
      old?.key !== key
        ? { key, direction: -1 }
        : old.direction === -1
          ? { key, direction: 1 }
          : null,
    );
  }
  const checkedCount = slice.filter((r) => ids.has(getRowId(r))).length;
  function setWidth(key: string, n: number) {
    setWidths((w) => ({ ...w, [key]: Math.max(72, Math.round(n)) }));
  }
  return (
    <div
      className="mv-table-frame"
      data-layout={layout}
      data-frozen={frozen}
      data-selection={selectable}
    >
      <div
        ref={scroller}
        className="mv-table-scroll"
        style={{ maxHeight }}
        tabIndex={0}
        role="region"
        aria-label={label}
      >
        <table
          className="mv-table"
          aria-label={label}
          style={{
            minWidth:
              resize || layout === "full"
                ? columns.reduce(
                    (sum, c) => sum + (widths[c.id] ?? c.width ?? 160),
                    selectable ? 40 : 0,
                  )
                : undefined,
          }}
        >
          <colgroup>
            {selectable && <col style={{ width: 40 }} />}
            {columns.map((c) => (
              <col key={c.id} style={{ width: widths[c.id] ?? c.width }} />
            ))}
          </colgroup>
          <thead>
            <tr>
              {selectable && (
                <th className="mv-check-cell">
                  <Checkbox
                    aria-label="Select all rows on this page"
                    disabled={!slice.length}
                    checked={
                      checkedCount === 0
                        ? false
                        : checkedCount === slice.length
                          ? true
                          : "indeterminate"
                    }
                    onCheckedChange={(v) => toggle(slice, v === true)}
                  />
                </th>
              )}
              {columns.map((c, i) => (
                <th
                  key={c.id}
                  data-first={i === 0}
                  data-number={!!c.numeric}
                  scope="col"
                  aria-sort={
                    sort?.key === c.id
                      ? sort.direction === 1
                        ? "ascending"
                        : "descending"
                      : undefined
                  }
                >
                  {c.sortValue ? (
                    <button
                      className="mv-sort"
                      onClick={() => cycle(c.id)}
                      type="button"
                    >
                      {c.label}
                      {sort?.key === c.id ? (
                        sort.direction === 1 ? (
                          <ArrowUp />
                        ) : (
                          <ArrowDown />
                        )
                      ) : (
                        <ArrowUpDown />
                      )}
                    </button>
                  ) : (
                    c.label
                  )}{" "}
                  {c.help && (
                    <InfoTip label={"About " + c.label}>{c.help}</InfoTip>
                  )}
                  {resize && i < columns.length - 1 && (
                    <span
                      className="mv-resizer"
                      role="separator"
                      aria-orientation="vertical"
                      aria-label={"Resize " + c.label}
                      aria-valuemin={72}
                      aria-valuenow={widths[c.id] ?? c.width ?? 160}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
                          e.preventDefault();
                          setWidth(
                            c.id,
                            (widths[c.id] ?? c.width ?? 160) +
                              (e.key === "ArrowLeft" ? -8 : 8),
                          );
                        }
                      }}
                      onPointerDown={(e) => {
                        const el = e.currentTarget,
                          x = e.clientX,
                          w = el.parentElement!.offsetWidth;
                        el.setPointerCapture(e.pointerId);
                        el.onpointermove = (event) =>
                          setWidth(c.id, w + event.clientX - x);
                        el.onlostpointercapture = () => {
                          el.onpointermove = null;
                          el.onlostpointercapture = null;
                        };
                      }}
                    />
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {slice.map((r) => (
              <tr key={getRowId(r)} data-selected={ids.has(getRowId(r))}>
                {selectable && (
                  <td className="mv-check-cell">
                    <Checkbox
                      aria-label={"Select " + getRowId(r)}
                      checked={ids.has(getRowId(r))}
                      onCheckedChange={(v) => toggle([r], v === true)}
                    />
                  </td>
                )}
                {columns.map((c, i) => (
                  <td key={c.id} data-first={i === 0} data-number={!!c.numeric}>
                    {c.render(r)}
                  </td>
                ))}
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={columns.length + Number(selectable)}>{empty}</td>
              </tr>
            )}
          </tbody>
          {showTotals && (
            <tfoot>
              <tr>
                {selectable && <td />}
                {columns.map((c, i) => (
                  <td key={c.id} data-first={i === 0} data-number={!!c.numeric}>
                    {c.total ? c.total(rows) : i === 0 ? "Total" : null}
                  </td>
                ))}
              </tr>
            </tfoot>
          )}
        </table>
      </div>
      <Pagination
        page={current}
        pageSize={size}
        total={rows.length}
        sizes={pageSizes}
        onPageChange={setPage}
        onPageSizeChange={(s) => {
          setSize(s);
          setPage(1);
        }}
        summary={summary}
      />
      {selected.length > 0 && actions && (
        <div className="mv-bulk" role="group" aria-label="Selection actions">
          <span aria-live="polite">{selected.length} selected</span>
          {actions.map((a) => (
            <Button
              key={a.label}
              size={28}
              variant="secondary"
              disabled={a.disabled?.(selected)}
              onClick={() => a.run(selected)}
            >
              {a.label}
            </Button>
          ))}
          <Button
            size={28}
            variant="secondary"
            aria-label="Clear selection"
            onClick={() => select(new Set())}
          >
            <X />
          </Button>
        </div>
      )}
    </div>
  );
}
export function ColumnPicker({
  columns,
  visible,
  onChange,
  label = "Columns",
}: {
  columns: readonly (Choice & { required?: boolean })[];
  visible: readonly string[];
  onChange: (ids: string[]) => void;
  label?: string;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" size={28}>
          <Columns3 />
          {label}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {columns.map((o) => (
          <DropdownMenuCheckboxItem
            key={o.value}
            checked={!!o.required || visible.includes(o.value)}
            disabled={o.disabled || o.required}
            onSelect={(e) => e.preventDefault()}
            onCheckedChange={(checked) =>
              onChange(
                checked
                  ? [...new Set([...visible, o.value])]
                  : visible.filter((id) => id !== o.value),
              )
            }
          >
            {o.label}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
export function TableToolbar({
  children,
  actions,
  label = "Table controls",
}: {
  label?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mv-toolbar" role="group" aria-label={label}>
      <div className="mv-row">{children}</div>
      {actions && <div className="mv-row">{actions}</div>}
    </div>
  );
}
export function FilterBar({
  children,
  filters,
  onClear,
}: {
  children?: React.ReactNode;
  filters: readonly { id: string; label: string; remove: () => void }[];
  onClear?: () => void;
}) {
  return (
    <div className="mv-row" aria-label="Filters">
      {children}
      {filters.map((f) => (
        <Button
          key={f.id}
          variant="secondary"
          size={28}
          aria-label={"Remove " + f.label}
          onClick={f.remove}
        >
          {f.label}
          <X size={12} />
        </Button>
      ))}
      {filters.length > 0 && onClear && (
        <Button variant="ghost" size={28} onClick={onClear}>
          Clear all
        </Button>
      )}
    </div>
  );
}
export function DateRange({
  label = "Date range",
  start,
  end,
  onApply,
}: {
  label?: string;
  start: string;
  end: string;
  onApply: (start: string, end: string) => void;
}) {
  const [open, setOpen] = React.useState(false),
    [from, setFrom] = React.useState(start),
    [to, setTo] = React.useState(end);
  return (
    <Modal
      title={label}
      open={open}
      onOpenChange={(v) => {
        if (v) {
          setFrom(start);
          setTo(end);
        }
        setOpen(v);
      }}
      trigger={
        <Button size={28} variant="secondary">
          {start} – {end}
        </Button>
      }
    >
      <form
        className="mv-stack"
        onSubmit={(e) => {
          e.preventDefault();
          if (from && to && from <= to) {
            onApply(from, to);
            setOpen(false);
          }
        }}
      >
        <label>
          From
          <input
            type="date"
            required
            value={from}
            max={to}
            onChange={(e) => setFrom(e.target.value)}
          />
        </label>
        <label>
          To
          <input
            type="date"
            required
            value={to}
            min={from}
            onChange={(e) => setTo(e.target.value)}
          />
        </label>
        <div className="mv-end">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button type="submit">Apply</Button>
        </div>
      </form>
    </Modal>
  );
}

export function SavedViews({
  views,
  value,
  onSelect,
  onSave,
  onDelete,
}: {
  views: readonly Choice[];
  value: string;
  onSelect: (id: string) => void;
  onSave: (name: string) => void | Promise<void>;
  onDelete?: (id: string) => void;
}) {
  const [open, setOpen] = React.useState(false),
    [name, setName] = React.useState(""),
    [busy, setBusy] = React.useState(false),
    [error, setError] = React.useState("");
  const fieldId = React.useId();
  return (
    <div className="mv-row">
      {views.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              className="mv-saved-select"
              variant="secondary"
              size={32}
              aria-label="Saved view"
            >
              Saved view:{" "}
              <span>
                {views.find((v) => v.value === value)?.label ?? "Choose view"}
              </span>
              ⌄
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {views.map((v) => (
              <div key={v.value} className="mv-saved-item">
                <DropdownMenuItem
                  disabled={v.disabled}
                  onSelect={() => onSelect(v.value)}
                >
                  {v.label}
                </DropdownMenuItem>
                {onDelete && (
                  <DropdownMenuItem
                    aria-label={"Delete " + v.label}
                    onSelect={() => onDelete(v.value)}
                  >
                    <X size={14} />
                  </DropdownMenuItem>
                )}
              </div>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      <Popover
        open={open}
        onOpenChange={(v) => {
          if (!busy) {
            setOpen(v);
            setName("");
            setError("");
          }
        }}
      >
        <PopoverTrigger asChild>
          <Button variant="ghost" size={32} className="mv-save-view">
            Save view
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start">
          <form
            className="mv-stack"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!name.trim() || busy) return;
              setBusy(true);
              setError("");
              try {
                await onSave(name.trim());
                setOpen(false);
                setName("");
              } catch (e) {
                setError(
                  e instanceof Error ? e.message : "Could not save view",
                );
              } finally {
                setBusy(false);
              }
            }}
          >
            <label htmlFor={fieldId}>View name</label>
            <Input
              id={fieldId}
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {error && <p role="alert">{error}</p>}
            <Button type="submit" disabled={busy || !name.trim()}>
              Save
            </Button>
          </form>
        </PopoverContent>
      </Popover>
    </div>
  );
}
