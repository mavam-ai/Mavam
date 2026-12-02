import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  FileCode2,
  Layers3,
  Menu,
  Monitor,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { recipes } from "@mavam/design-system/examples";
import catalog from "../examples/catalog.json";

declare const sources: Record<string, string>;
type Id = keyof typeof recipes;
const entries = Object.entries(catalog) as [Id, (typeof catalog)[Id]][];
const guides: Record<Id, string> = {
  button: "Trigger an action with a labeled control.",
  "split-button": "Keep a primary action and its alternatives together.",
  field: "Pair a form control with its label, hint, and validation message.",
  input: "Accept a single line of text with an optional icon or prefix.",
  "code-input": "Enter a numeric verification code across a row of cells.",
  textarea: "Enter a note or another multiline text value.",
  select: "Choose one value from a predefined list.",
  checkbox: "Select independent options or show a partially selected group.",
  radio: "Choose one option from a group of related choices.",
  switch: "Turn a setting on or off.",
  slider: "Adjust a numeric value along a track.",
  "search-input": "Enter a search query and clear it in one action.",
  "date-range": "Select a start and end date and apply them together.",
  form: "Collect named form values and handle submission.",
  "number-input": "Enter a numeric value or adjust it with step controls.",
  combobox: "Search the available options and select a value.",
  badge: "Label a value or link to related content.",
  "status-badge":
    "Communicate the state of an item with a label, icon, or dot.",
  card: "Group a heading and related content on a shared surface.",
  tooltip: "Show a short explanation when its trigger is hovered or focused.",
  "info-tip": "Attach an explanation to a metric or table heading.",
  tabs: "Switch between related sections within a page.",
  dialog: "Open a focused task above the current page.",
  dropdown: "Offer a list of actions from a compact trigger.",
  popover: "Place contextual information beside its trigger.",
  pagination: "Navigate between result pages and adjust how many rows appear.",
  breadcrumbs: "Show the path from a parent page to the current location.",
  separator: "Divide adjacent groups of content.",
  disclosure: "Reveal additional details in place.",
  "segmented-tabs": "Switch between views in a compact group of options.",
  "alert-banner": "Explain a condition that affects the current task.",
  progress: "Show how much of a measurable task is complete.",
  spinner: "Indicate that an operation is in progress.",
  skeleton: "Reserve space for content while it loads.",
  "avatar-logo": "Identify a person or provider with an image or initials.",
  "copy-button": "Copy a supplied value to the clipboard.",
  "page-shell":
    "Compose a workspace from sidebar navigation and a content region.",
  "page-header":
    "Combine a page title with context, breadcrumbs, and an action.",
  "kpi-tile":
    "Display a metric with optional context, trend, and expanded plot.",
  "table-summary": "Summarize the totals that belong to a result set.",
  "score-card":
    "Present a score alongside its maximum and calculation details.",
  chart:
    "Explore time series and category data in line, column, and bar charts.",
  "basis-chip": "Label the time window or basis for a figure.",
  "source-chip": "Identify the platforms that supplied the data.",
  "provenance-chip": "Indicate whether a figure was reported or calculated.",
  table: "Display sortable records with selection, totals, and pagination.",
  toolbar: "Combine search, filters, and saved views for tables and charts.",
  "column-picker": "Choose which optional columns appear in a table.",
  "side-inspector": "Inspect details in a panel alongside the current view.",
  "filter-bar":
    "Review active filters and remove them individually or together.",
  "scope-bar": "Set the context for the data shown below.",
  "action-list": "Group related tasks and expandable details.",
  "recommendation-card": "Review a recommendation and approve or dismiss it.",
  "confirm-dialog": "Confirm a consequential action before it runs.",
  "connect-card": "Show a provider’s connection status and available action.",
  "connect-flow":
    "Choose an account, preview access, and confirm a connection.",
  "consent-panel": "Review the permissions requested for a connection.",
  "choose-preview-apply": "Preview a selection before applying the change.",
  "request-approval-card":
    "Present a request and capture an approval decision.",
  "activity-timeline": "Inspect recorded events and their supporting details.",
  "access-log": "Review access events in a structured table.",
  "members-roles": "Review workspace members and their module permissions.",
  "invite-dialog": "Invite a member or edit their module roles.",
  "empty-state": "Explain why a result set is empty and offer a next action.",
  "loading-state": "Communicate that content is still loading.",
  "error-state": "Explain a failure and provide a recovery action.",
  "no-access-state": "Explain when a user lacks permission to view content.",
  "reconnect-state": "Prompt a user to restore a provider connection.",
  "ads-page-states":
    "Render the page state that matches the availability of advertising data.",
  "organization-chooser": "Choose which organization to work in.",
  "sign-in-card": "Guide a user through identification and code verification.",
  "entry-form-controls":
    "Capture identity information with controls sized for sign-in.",
};
const installation = "npm install ./mavam-design-system-0.1.0.tgz";
function selected(): Id {
  const key = location.hash.slice(1).split("/")[0];
  return Object.hasOwn(recipes, key) ? (key as Id) : "button";
}
function preference(key: string, fallback: string) {
  try {
    return localStorage.getItem("mavam.react." + key) || fallback;
  } catch {
    return fallback;
  }
}
function remember(key: string, value: string) {
  try {
    localStorage.setItem("mavam.react." + key, value);
  } catch {}
}

function CopyCode({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Copied");
    } catch {
      setStatus("Select and copy the code below");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 2200);
  }
  return (
    <button
      className="docs-icon"
      type="button"
      onClick={copy}
      aria-label={label}
      title={status || label}
    >
      {status === "Copied" ? <Check /> : <Copy />}
      <span
        role="status"
        className={status.startsWith("Select") ? "copy-error" : "sr-only"}
      >
        {status}
      </span>
    </button>
  );
}
function highlight(code: string) {
  const parts = code.split(
    /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:import|from|export|default|function|return|const|type|true|false|null)\b|\b[A-Z]\w*(?=[\s/>({]))/g,
  );
  return parts.map((part, i) =>
    i % 2 ? (
      <span
        key={i}
        className={
          /^["']/.test(part)
            ? "syntax-string"
            : /^[A-Z]/.test(part)
              ? "syntax-name"
              : "syntax-key"
        }
      >
        {part}
      </span>
    ) : (
      part
    ),
  );
}
function CodeBlock({
  code,
  file,
  command = false,
  download,
}: {
  code: string;
  file: string;
  command?: boolean;
  download?: string;
}) {
  return (
    <div className="docs-code">
      <div className="code-head">
        <span>
          {command ? <Terminal /> : <FileCode2 />}
          {file}
        </span>
        <div>
          {download && (
            <a
              className="docs-icon"
              href={download}
              download
              title="Download TSX"
              aria-label="Download TSX"
            >
              <ArrowDownToLine />
            </a>
          )}
          <CopyCode label={"Copy " + file} value={code} />
        </div>
      </div>
      <pre tabIndex={0}>
        <code>{highlight(code.trimEnd())}</code>
      </pre>
    </div>
  );
}
function ComponentNav({
  id,
  onChoose,
  searchRef,
}: {
  id: Id;
  onChoose: () => void;
  searchRef: React.RefObject<HTMLInputElement | null>;
}) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const found = entries.filter(([key, item]) =>
    [key, item.name, item.group, ...item.exports].some((s) =>
      s.toLowerCase().includes(term),
    ),
  );
  const groups = Array.from(new Set(found.map(([, item]) => item.group)));
  return (
    <>
      <div className="docs-search">
        <Search />
        <input
          ref={searchRef}
          aria-label="Find a component"
          placeholder="Find a component…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && found.length) {
              location.hash = found[0][0];
              onChoose();
            }
            if (e.key === "Escape" && query) {
              e.stopPropagation();
              setQuery("");
            }
          }}
        />
        {query ? (
          <button
            type="button"
            className="search-clear"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              searchRef.current?.focus();
            }}
          >
            <X />
          </button>
        ) : (
          <kbd>/</kbd>
        )}
      </div>
      <nav className="docs-items" aria-label="Component catalog">
        {groups.map((group) => (
          <div className="docs-group" key={group}>
            <h2>{group}</h2>
            {found
              .filter(([, item]) => item.group === group)
              .map(([key, item]) => (
                <a
                  key={key}
                  href={"#" + key}
                  aria-current={id === key ? "page" : undefined}
                  onClick={onChoose}
                >
                  {item.name}
                </a>
              ))}
          </div>
        ))}
        {!found.length && <p role="status">No matching components.</p>}
      </nav>
    </>
  );
}
function LibraryPreview({
  id,
  route,
  palette,
  brand,
  onVariant,
}: {
  onVariant: (hash: string) => void;
  id: Id;
  route: string;
  palette: string;
  brand: string;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const initial = useRef(route);
  const [height, setHeight] = useState(480);
  useEffect(() => {
    function send(type: string, data: Record<string, string>) {
      frame.current?.contentWindow?.postMessage(
        { source: "mavam-catalog", type, ...data },
        "*",
      );
    }
    function sync() {
      send("appearance", { palette, brand });
      send("route", { hash: route });
    }
    function receive(event: MessageEvent) {
      const message = event.data;
      if (
        event.source !== frame.current?.contentWindow ||
        message?.source !== "mavam-specimen"
      )
        return;
      if (message.type === "ready") sync();
      if (
        message.type === "page" &&
        Number.isFinite(message.height) &&
        message.height > 0
      ) {
        setHeight(message.height);
      }
      if (
        message.type === "variant" &&
        message.hash?.slice(1).split("/")[0] === id &&
        message.hash !== location.hash
      ) {
        history.replaceState(history.state, "", message.hash);
        onVariant(message.hash);
      }
      if (message.type === "navigate" && typeof message.hash === "string") {
        const key = message.hash.slice(1).split("/")[0];
        if (Object.hasOwn(recipes, key)) location.hash = message.hash;
        else location.assign("../index.html" + message.hash);
      }
    }
    window.addEventListener("message", receive);
    sync();
    return () => window.removeEventListener("message", receive);
  }, [route, palette, brand, id, onVariant]);
  return (
    <iframe
      ref={frame}
      className="library-specimen"
      title={catalog[id].name + " · design library"}
      src={"../index.html?specimen" + initial.current}
      style={{ height }}
    />
  );
}

function Catalog() {
  const [id, setId] = useState(selected),
    [palette, setPalette] = useState(() => preference("palette", "light")),
    [brand, setBrand] = useState(() => preference("brand", "merchant"));
  const [route, setRoute] = useState(() =>
    selected() === location.hash.slice(1).split("/")[0]
      ? location.hash
      : "#" + selected(),
  );
  const [tab, setTab] = useState<"preview" | "react" | "code">("preview");
  const drawer = useRef<HTMLDialogElement>(null),
    desktopSearch = useRef<HTMLInputElement>(null),
    mobileSearch = useRef<HTMLInputElement>(null),
    sidebar = useRef<HTMLElement>(null);
  const Example = recipes[id],
    item = catalog[id],
    code = sources[id],
    index = entries.findIndex(([key]) => key === id),
    sections = [
      "Example",
      "Installation",
      "Usage",
      ...(id === "field" ? ["API reference"] : []),
    ];
  function openMenu() {
    drawer.current?.showModal();
    mobileSearch.current?.focus();
  }
  useEffect(() => {
    function sync() {
      setId(selected());
      setRoute(
        Object.hasOwn(recipes, location.hash.slice(1).split("/")[0])
          ? location.hash
          : "#" + selected(),
      );
      setTab("preview");
      drawer.current?.close();
      window.scrollTo(0, 0);
    }
    function shortcut(e: KeyboardEvent) {
      if (
        (e.key === "/" &&
          !e.metaKey &&
          !e.ctrlKey &&
          !e.altKey &&
          !/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName) &&
          !(e.target as HTMLElement).isContentEditable) ||
        ((e.metaKey || e.ctrlKey) && e.key === "k")
      ) {
        e.preventDefault();
        if (window.matchMedia("(max-width: 820px)").matches) {
          if (!drawer.current?.open) openMenu();
          else mobileSearch.current?.focus();
        } else desktopSearch.current?.focus();
      }
    }
    window.addEventListener("hashchange", sync);
    window.addEventListener("keydown", shortcut);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("keydown", shortcut);
    };
  }, []);
  useEffect(() => {
    document.title = item.name + " · MAVAM React catalog";
    const list = sidebar.current?.querySelector(".docs-items"),
      active = list?.querySelector('[aria-current="page"]');
    if (list && active) {
      const r = active.getBoundingClientRect(),
        box = list.getBoundingClientRect();
      if (r.top < box.top || r.bottom > box.bottom)
        list.scrollTop += r.top - box.top - 60;
    }
  }, [id]);
  useEffect(() => {
    document.documentElement.dataset.palette = palette;
    document.documentElement.dataset.brand = brand;
    remember("palette", palette);
    remember("brand", brand);
  }, [palette, brand]);
  const usageImports =
    code.match(/import\s*\{[^}]+\}\s*from\s*"@mavam\/design-system";/)?.[0] ??
    "import { " + item.exports.join(", ") + ' } from "@mavam/design-system";';
  const tabButton = (key: "preview" | "react" | "code", label: string) => (
    <button
      type="button"
      className="preview-tab"
      id={"tab-" + key}
      role="tab"
      aria-controls={"panel-" + key}
      aria-selected={tab === key}
      tabIndex={tab === key ? 0 : -1}
      onClick={() => setTab(key)}
      onKeyDown={(e) => {
        if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
          e.preventDefault();
          const tabs = ["preview", "react", "code"] as const;
          const index = tabs.indexOf(key);
          const next =
            tabs[
              e.key === "Home"
                ? 0
                : e.key === "End"
                  ? 2
                  : (index + (e.key === "ArrowRight" ? 1 : 2)) % 3
            ];
          setTab(next);
          document.getElementById("tab-" + next)?.focus();
        }
      }}
    >
      {key === "preview" ? <Monitor /> : <Code2 />}
      {label}
    </button>
  );
  function sectionLink(name: string) {
    document.getElementById("docs-" + name)?.scrollIntoView({ block: "start" });
  }
  return (
    <>
      <a
        className="skip-link"
        href="#docs-main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("docs-main")?.focus();
        }}
      >
        Skip to component
      </a>
      <header className="docs-head">
        <button
          className="docs-icon mobile-menu"
          onClick={openMenu}
          aria-label="Open component catalog"
        >
          <Menu />
        </button>
        <a className="docs-brand" href="../index.html">
          <Layers3 aria-hidden />
          MAVAM
        </a>
        <span className="head-line" />
        <span className="head-title">React catalog</span>
        <div className="head-actions">
          <a className="library-back" href={"../index.html" + route}>
            <BookOpen />
            Design library
            <ArrowUpRight />
          </a>
          <label className="brand-picker">
            <select
              aria-label="Brand"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
            >
              <option value="merchant">Merchant</option>
              <option value="lender">Lender</option>
            </select>
            <ChevronDown />
          </label>
          <button
            className="docs-icon"
            onClick={() => setPalette(palette === "dark" ? "light" : "dark")}
            aria-label={
              palette === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            title={
              palette === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
          >
            {palette === "dark" ? <Moon /> : <Sun />}
          </button>
        </div>
      </header>
      <aside className="docs-sidebar" ref={sidebar}>
        <ComponentNav id={id} onChoose={() => {}} searchRef={desktopSearch} />
      </aside>
      <dialog
        ref={drawer}
        className="docs-drawer"
        aria-label="Component catalog"
        onClick={(e) => {
          if (e.target === drawer.current) drawer.current.close();
        }}
      >
        <div>
          <div className="drawer-heading">
            Components
            <button
              className="docs-icon"
              aria-label="Close catalog"
              onClick={() => drawer.current?.close()}
            >
              <X />
            </button>
          </div>
          <ComponentNav
            id={id}
            searchRef={mobileSearch}
            onChoose={() => drawer.current?.close()}
          />
        </div>
      </dialog>
      <div className="docs-sheet">
        <div className="doc-columns">
          <main className="docs-article" id="docs-main" tabIndex={-1}>
            <div className="doc-top">
              <div className="doc-path">
                Components <ChevronRight /> {item.group}
              </div>
              <nav aria-label="Adjacent components">
                {[-1, 1].map((n) => {
                  const next = entries[index + n];
                  return (
                    next && (
                      <a
                        className="docs-icon"
                        href={"#" + next[0]}
                        key={n}
                        aria-label={
                          (n < 0 ? "Previous: " : "Next: ") + next[1].name
                        }
                        title={next[1].name}
                      >
                        {n < 0 ? <ArrowLeft /> : <ArrowRight />}
                      </a>
                    )
                  );
                })}
              </nav>
            </div>
            <h1>{item.name}</h1>
            <p className="doc-lead">{guides[id]}</p>
            <section id="docs-Example" className="doc-example">
              <div className="demo-bar">
                <div role="tablist" aria-label="Example display">
                  {tabButton("preview", "Design library")}
                  {tabButton("react", "React example")}
                  {tabButton("code", "React code")}
                </div>
              </div>
              <div
                id="panel-preview"
                role="tabpanel"
                aria-labelledby="tab-preview"
                hidden={tab !== "preview"}
              >
                <LibraryPreview
                  key={id}
                  id={id}
                  route={route}
                  brand={brand}
                  palette={palette}
                  onVariant={setRoute}
                />
              </div>
              <div
                id="panel-react"
                role="tabpanel"
                aria-labelledby="tab-react"
                hidden={tab !== "react"}
              >
                <div
                  id="example"
                  key={id}
                  className={
                    [
                      "chart",
                      "table",
                      "members-roles",
                      "access-log",
                      "page-shell",
                      "skeleton",
                      "toolbar",
                      "loading-state",
                    ].includes(id)
                      ? "wide-demo"
                      : ""
                  }
                  aria-label={item.name + " example"}
                >
                  {tab === "react" && <Example />}
                </div>
              </div>
              <div
                id="panel-code"
                role="tabpanel"
                aria-labelledby="tab-code"
                hidden={tab !== "code"}
              >
                <CodeBlock
                  code={code}
                  file={id + ".tsx"}
                  download={"../react/examples/" + id + ".tsx"}
                />
              </div>
            </section>
            <section id="docs-Installation" className="doc-section">
              <h2>Installation</h2>
              <p>
                Download the{" "}
                <a href="../mavam-design-system-0.1.0.tgz" download>
                  React package
                </a>{" "}
                to your project, then install it with npm.
              </p>
              <CodeBlock file="Terminal" code={installation} command />
            </section>
            <section id="docs-Usage" className="doc-section">
              <h2>Usage</h2>
              <p>
                Load the stylesheet once in your app and import the components
                used in this example.
              </p>
              <CodeBlock
                file="Imports"
                code={
                  'import "@mavam/design-system/styles.css";\n' + usageImports
                }
              />
              <a className="spec-link" href={"../index.html" + route}>
                Component specification <ArrowUpRight />
              </a>
            </section>
            {id === "field" && (
              <section id="docs-API reference" className="doc-section">
                <h2>API reference</h2>
                <table className="field-api">
                  <thead>
                    <tr>
                      <th>Prop</th>
                      <th>Usage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["label", "Visible label associated with the control."],
                      ["hint", "Optional helper text below the control."],
                      [
                        "error",
                        "Validation message that takes precedence over the hint.",
                      ],
                      [
                        "children",
                        "Render the control with the supplied id and accessibility attributes.",
                      ],
                    ].map(([name, desc]) => (
                      <tr key={name}>
                        <td>
                          <code>{name}</code>
                        </td>
                        <td>{desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            )}
          </main>
          <aside className="doc-outline" aria-label="On this page">
            <strong>On this page</strong>
            {sections.map((name) => (
              <button key={name} onClick={() => sectionLink(name)}>
                {name}
              </button>
            ))}
            <a href={"../react/examples/" + id + ".tsx"} download>
              <ArrowDownToLine />
              Download TSX
            </a>
          </aside>
        </div>
      </div>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<Catalog />);
