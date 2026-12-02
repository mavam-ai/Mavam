import * as React from "react";
import {
  PanelLeft,
  ChevronRight,
  Pencil,
  Trash2,
  Mail,
  KeyRound,
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Checkbox } from "./ui/checkbox";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import {
  SplitButton,
  SelectField,
  CodeInput,
  TextInput,
  FieldWrapper,
  type Choice,
  type Action,
} from "./controls";
import { DataTable, type Column } from "./data";
import {
  StatusBadge,
  Disclosure,
  Modal,
  ConfirmationDialog,
} from "./presentation";
import { Popover, PopoverTrigger, PopoverContent } from "./ui/popover";

export function ScopeBar(props: React.ComponentProps<typeof SelectField>) {
  return (
    <div className="mv-toolbar">
      <SelectField {...props} prepend />
    </div>
  );
}
export type NavGroup = {
  label: string;
  items: readonly { label: string; href: string; icon?: React.ReactNode }[];
};
export function PageShell({
  groups,
  active,
  children,
  footer,
  brand = "merchant",
  collapsed,
  onCollapsedChange,
}: {
  groups: readonly NavGroup[];
  active: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  brand?: "merchant" | "lender";
  collapsed?: boolean;
  onCollapsedChange?: (v: boolean) => void;
}) {
  const [local, setLocal] = React.useState(false);
  const rail = collapsed ?? local;
  return (
    <div className="mv-shell" data-rail={rail} data-brand={brand}>
      <aside>
        <Button
          variant="ghost"
          size={32}
          aria-label={rail ? "Open sidebar" : "Collapse sidebar"}
          aria-expanded={!rail}
          onClick={() => {
            setLocal(!rail);
            onCollapsedChange?.(!rail);
          }}
        >
          <PanelLeft />
        </Button>
        <nav>
          {groups.map((g) => (
            <section key={g.label}>
              <h4>{g.label}</h4>
              {g.items.map((i) => (
                <a
                  key={i.href}
                  href={i.href}
                  aria-current={i.href === active ? "page" : undefined}
                  title={i.label}
                >
                  {i.icon ?? (
                    <b className="mv-rail-fallback" aria-hidden>
                      {i.label[0]}
                    </b>
                  )}
                  <span>{i.label}</span>
                </a>
              ))}
            </section>
          ))}
        </nav>
        {footer}
      </aside>
      <main>{children}</main>
    </div>
  );
}
export type ActionItem = {
  id: string;
  title: string;
  description?: React.ReactNode;
  badge?: React.ReactNode;
  details?: React.ReactNode;
  action?: Action;
};
export function ActionList({
  title,
  items,
}: {
  title: string;
  items: readonly ActionItem[];
}) {
  return (
    <section className="mv-list">
      <h3>{title}</h3>
      {items.map((i) => (
        <article key={i.id}>
          {i.badge}
          {i.details ? (
            <Disclosure label={i.title}>{i.details}</Disclosure>
          ) : (
            <strong>{i.title}</strong>
          )}
          {i.description && <div className="mv-muted">{i.description}</div>}
          {i.action && (
            <Button
              variant="link"
              size={28}
              onClick={i.action.run}
              disabled={i.action.disabled}
            >
              {i.action.label}
            </Button>
          )}
        </article>
      ))}
    </section>
  );
}
export function ActivityTimeline({
  title = "Execution timeline",
  events,
}: {
  title?: string;
  events: readonly ActionItem[];
}) {
  return <ActionList title={title} items={events} />;
}
export function AccessLog<T>(props: React.ComponentProps<typeof DataTable<T>>) {
  return <DataTable {...props} />;
}
export function RecommendationCard({
  title,
  children,
  status = "open",
  onApprove,
  onDismiss,
}: {
  title: string;
  children?: React.ReactNode;
  status?: "open" | "approved" | "dismissed";
  onApprove: () => void;
  onDismiss: () => void;
}) {
  return (
    <article className="mv-panel mv-stack">
      <h3>{title}</h3>
      {children}
      {status === "open" ? (
        <div className="mv-row">
          <Button onClick={onApprove}>Approve</Button>
          <Button variant="secondary" onClick={onDismiss}>
            Dismiss
          </Button>
        </div>
      ) : (
        <StatusBadge tone={status === "approved" ? "success" : "neutral"}>
          {status === "approved" ? "Approved" : "Dismissed"}
        </StatusBadge>
      )}
    </article>
  );
}
export function RequestApprovalCard(
  props: React.ComponentProps<typeof RecommendationCard>,
) {
  return <RecommendationCard {...props} />;
}
export function ConnectCard({
  provider,
  connected,
  action,
  children,
  logo,
}: {
  provider: string;
  connected: boolean;
  action: Action;
  children?: React.ReactNode;
  logo?: React.ReactNode;
}) {
  return (
    <article className="mv-panel mv-stack">
      <div className="mv-row">
        {logo}
        <h3>{provider}</h3>
        <StatusBadge tone={connected ? "success" : "neutral"}>
          {connected ? "Connected" : "Disconnected"}
        </StatusBadge>
      </div>
      {children}
      <Button
        variant={connected ? "secondary" : "primary"}
        disabled={action.disabled}
        onClick={action.run}
      >
        {action.label}
      </Button>
    </article>
  );
}
export function ConsentPanel({
  permissions,
  accepted,
  onChange,
}: {
  permissions: readonly string[];
  accepted: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <section>
      <ul>
        {permissions.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <label className="mv-row">
        <Checkbox
          checked={accepted}
          onCheckedChange={(v) => onChange(v === true)}
        />
        Allow these permissions
      </label>
    </section>
  );
}
export function ChoosePreviewApply({
  label,
  options,
  preview,
  onApply,
  permissions,
}: {
  label: string;
  options: Choice[];
  preview: (value: string) => React.ReactNode;
  onApply: (value: string) => Promise<void> | void;
  permissions?: string[];
}) {
  const [value, setValue] = React.useState(""),
    [step, setStep] = React.useState(0),
    [consent, setConsent] = React.useState(false),
    [busy, setBusy] = React.useState(false),
    [error, setError] = React.useState("");
  const lock = React.useRef(false);
  async function apply() {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");
    try {
      await onApply(value);
      setStep(2);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not apply changes");
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  if (step === 2) return <p role="status">Changes applied</p>;
  return (
    <div className="mv-panel mv-stack">
      {step === 0 ? (
        <>
          <SelectField
            label={label}
            options={options}
            value={value}
            onValueChange={setValue}
          />
          <Button
            disabled={!options.some((o) => o.value === value && !o.disabled)}
            onClick={() => setStep(1)}
          >
            Preview
          </Button>
        </>
      ) : (
        <>
          {preview(value)}
          {permissions && (
            <ConsentPanel
              permissions={permissions}
              accepted={consent}
              onChange={setConsent}
            />
          )}
          <div className="mv-row">
            <Button
              variant="secondary"
              disabled={busy}
              onClick={() => {
                setStep(0);
                setConsent(false);
                setError("");
              }}
            >
              Back
            </Button>
            <Button
              disabled={busy || (!!permissions && !consent)}
              onClick={apply}
            >
              {busy ? "Applying…" : "Apply"}
            </Button>
          </div>
        </>
      )}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
export function ConnectFlow(
  props: React.ComponentProps<typeof ChoosePreviewApply> & {
    permissions: string[];
  },
) {
  return <ChoosePreviewApply {...props} />;
}
export type Grant = "none" | "viewer" | "manager";
export function RoleMatrix({
  modules,
  grants,
  onChange,
}: {
  modules: readonly Choice[];
  grants: Record<string, Grant>;
  onChange: (v: Record<string, Grant>) => void;
}) {
  return (
    <div className="mv-role-matrix">
      <div className="mv-grants-head">
        Module <span>None · Viewer · Manager</span>
      </div>
      {modules.map((m) => (
        <div key={m.value}>
          <span>{m.label}</span>
          <RadioGroup
            aria-label={m.label}
            value={grants[m.value] ?? "none"}
            onValueChange={(v) =>
              onChange({ ...grants, [m.value]: v as Grant })
            }
          >
            {(["none", "viewer", "manager"] as const).map((g) => (
              <RadioGroupItem
                key={g}
                value={g}
                aria-label={m.label + " " + g}
              />
            ))}
          </RadioGroup>
        </div>
      ))}
    </div>
  );
}
type Invite = { email: string; grants: Record<string, Grant> };
export function InviteDialog({
  open,
  onOpenChange,
  modules,
  onApply,
  member,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  modules: Choice[];
  onApply: (v: Invite) => void | Promise<void>;
  member?: Invite;
}) {
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={member ? "Edit roles" : "Invite member"}
    >
      {open && (
        <MemberForm
          key={member?.email ?? "invite"}
          modules={modules}
          member={member}
          close={() => onOpenChange(false)}
          onApply={onApply}
        />
      )}
    </Modal>
  );
}
function MemberForm({
  modules,
  member,
  close,
  onApply,
}: {
  modules: Choice[];
  member?: Invite;
  close: () => void;
  onApply: (v: Invite) => void | Promise<void>;
}) {
  const [email, setEmail] = React.useState(member?.email ?? ""),
    [grants, setGrants] = React.useState(member?.grants ?? {}),
    [busy, setBusy] = React.useState(false),
    [error, setError] = React.useState("");
  return (
    <form
      className="mv-stack"
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy) return;
        setBusy(true);
        setError("");
        try {
          await onApply({ email, grants });
          close();
        } catch (e) {
          setError(e instanceof Error ? e.message : "Could not save");
        } finally {
          setBusy(false);
        }
      }}
    >
      <FieldWrapper label="Email">
        {(props) => (
          <TextInput
            {...props}
            type="email"
            required
            readOnly={!!member}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        )}
      </FieldWrapper>
      <RoleMatrix modules={modules} grants={grants} onChange={setGrants} />
      {error && <p role="alert">{error}</p>}
      <div className="mv-row">
        <Button variant="secondary" onClick={close}>
          Cancel
        </Button>
        <Button type="submit" disabled={busy}>
          {member ? "Apply" : "Invite"}
        </Button>
      </div>
    </form>
  );
}
export type Member = Invite & {
  id: string;
  name: string;
  role: string;
  active?: boolean;
};
function MemberPromotion({ options }: { options: Action[] }) {
  const [primary, ...items] = options.filter((option) => !option.disabled);
  if (!primary) return null;
  return items.length ? (
    <SplitButton
      variant="secondary"
      size={28}
      primary={primary}
      items={items}
    />
  ) : (
    <Button variant="secondary" size={28} onClick={primary.run}>
      {primary.label}
    </Button>
  );
}
export function MembersTable({
  members,
  modules,
  onEdit,
  onRemove,
  promotions,
}: {
  members: Member[];
  modules: Choice[];
  onEdit: (m: Member) => void;
  promotions?: (m: Member) => Action[];
  onRemove?: (m: Member) => void;
}) {
  const cols: Column<Member>[] = [
    {
      id: "name",
      label: "User",
      render: (m) => (
        <>
          {m.name}
          <div className="mv-muted">{m.email}</div>
        </>
      ),
    },
    {
      id: "role",
      label: "Role",
      render: (m) => (
        <StatusBadge tone={m.role === "Owner" ? "warning" : "neutral"}>
          {m.role}
        </StatusBadge>
      ),
    },
    ...(["manager", "viewer"] as const).map((g) => ({
      id: g,
      label: "Module " + g,
      render: (m: Member) => {
        const list = modules.filter((o) => m.grants[o.value] === g);
        return list.length && list.length === modules.length ? (
          <Badge variant="secondary">All modules</Badge>
        ) : (
          list.map((x) => (
            <Badge key={x.value} variant="secondary">
              {x.label}
            </Badge>
          ))
        );
      },
    })),
    {
      id: "active",
      label: "Status",
      render: (m) => (
        <StatusBadge tone={m.active ? "success" : "neutral"}>
          {m.active ? "Active" : "Pending"}
        </StatusBadge>
      ),
    },
    {
      id: "actions",
      label: "Actions",
      render: (m) => (
        <div className="mv-row">
          {promotions && <MemberPromotion options={promotions(m)} />}
          <Button
            size={28}
            variant="secondary"
            aria-label={"Edit " + m.name}
            onClick={() => onEdit(m)}
          >
            <Pencil />
          </Button>
          {onRemove && m.role !== "Owner" && (
            <ConfirmationDialog
              title={"Remove " + m.name + "?"}
              destructive
              confirmLabel="Remove"
              onConfirm={() => onRemove(m)}
              trigger={
                <Button
                  variant="secondary"
                  size={28}
                  aria-label={"Remove " + m.name}
                >
                  <Trash2 />
                </Button>
              }
            />
          )}
        </div>
      ),
    },
  ];
  return (
    <DataTable
      label="Members"
      rows={members}
      columns={cols}
      getRowId={(m) => m.id}
    />
  );
}
export function OrganizationChooser({
  organizations,
  value,
  onSelect,
  onCreate,
  onSignOut,
}: {
  organizations: Choice[];
  value: string;
  onSelect: (v: string) => void;
  onCreate?: () => void;
  onSignOut?: () => void;
}) {
  const [open, setOpen] = React.useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="secondary">
          {organizations.find((o) => o.value === value)?.label ??
            "Choose organization"}
          <ChevronRight />
        </Button>
      </PopoverTrigger>
      <PopoverContent aria-label="Organizations" className="mv-stack">
        {organizations.map((o) => (
          <Button
            key={o.value}
            variant={o.value === value ? "secondary" : "ghost"}
            disabled={o.disabled}
            onClick={() => {
              onSelect(o.value);
              setOpen(false);
            }}
          >
            {o.icon}
            {o.label}
          </Button>
        ))}
        {onCreate && (
          <Button
            variant={organizations.length ? "secondary" : "primary"}
            onClick={() => {
              setOpen(false);
              onCreate();
            }}
          >
            Add new organization
          </Button>
        )}
        {onSignOut && (
          <Button
            variant="link"
            onClick={() => {
              setOpen(false);
              onSignOut();
            }}
          >
            Sign out
          </Button>
        )}
      </PopoverContent>
    </Popover>
  );
}
export function EntryInput(props: React.ComponentProps<typeof TextInput>) {
  return (
    <div className="mv-entry-input">
      <TextInput {...props} />
    </div>
  );
}
export function SignInCard({
  step,
  onSubmit,
  onResend,
  error,
  onPasskey,
  onChangeAccount,
  resendAfter = 0,
  remember = false,
  onRememberChange,
  busy = false,
}: {
  step: "email" | "code" | "expired" | "locked" | "success";
  onSubmit: (value: string) => void;
  onPasskey?: (identity: string) => void;
  onChangeAccount?: () => void;
  resendAfter?: number;
  remember?: boolean;
  onRememberChange?: (v: boolean) => void;
  onResend?: () => void;
  error?: string;
  busy?: boolean;
}) {
  const [email, setEmail] = React.useState(""),
    [code, setCode] = React.useState("");
  const text = {
    email: "Sign in",
    code: "Enter your verification code",
    expired: "Code expired",
    locked: "Account locked",
    success: "Signed in",
  };
  return (
    <form
      className="mv-panel mv-stack mv-entry"
      onSubmit={(e) => {
        e.preventDefault();
        if (
          !busy &&
          (step === "email" || (step === "code" && code.length === 6))
        )
          onSubmit(step === "email" ? email : code);
      }}
    >
      <h2>{text[step]}</h2>
      {step === "email" && (
        <FieldWrapper label="Email">
          {(p) => (
            <EntryInput
              {...p}
              type="text"
              icon={<Mail size={16} />}
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          )}
        </FieldWrapper>
      )}
      {step === "email" && onRememberChange && (
        <label className="mv-row">
          <Checkbox
            checked={remember}
            onCheckedChange={(v) => onRememberChange(v === true)}
          />
          Remember me
        </label>
      )}
      {step === "email" && onPasskey && (
        <Button
          variant="secondary"
          disabled={busy}
          onClick={() => onPasskey(email)}
        >
          <KeyRound />
          Passkey
        </Button>
      )}
      {["code", "expired", "locked"].includes(step) && (
        <CodeInput
          disabled={busy || step !== "code"}
          aria-invalid={!!error}
          value={code}
          onChange={setCode}
          autoComplete="one-time-code"
        />
      )}
      {error && <p role="alert">{error}</p>}
      {(step === "email" || step === "code") && (
        <Button
          type="submit"
          disabled={busy || (step === "code" && code.length !== 6)}
        >
          Continue
        </Button>
      )}
      {onResend && (step === "code" || step === "expired") && (
        <Button
          variant="link"
          disabled={busy || resendAfter > 0}
          onClick={() => {
            setCode("");
            onResend();
          }}
        >
          {resendAfter > 0 ? "Resend in " + resendAfter + "s" : "Resend code"}
        </Button>
      )}
      {step !== "email" && step !== "success" && onChangeAccount && (
        <Button variant="link" onClick={onChangeAccount}>
          Change account
        </Button>
      )}
    </form>
  );
}
