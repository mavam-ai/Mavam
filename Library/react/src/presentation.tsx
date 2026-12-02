"use client";
import * as React from "react";
import {
  Check,
  ChevronUp,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  Copy,
  Info,
  LoaderCircle,
  TriangleAlert,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Skeleton } from "./ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogClose,
  DialogTrigger,
} from "./ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "./ui/sheet";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./ui/breadcrumb";
import { cn } from "./utils";

export type Tone = "success" | "info" | "warning" | "destructive" | "neutral";
export function StatusBadge({
  tone = "neutral",
  children,
  presentation = "label",
  icon,
}: {
  tone?: Tone;
  children: React.ReactNode;
  presentation?: "label" | "icon" | "dot";
  icon?: React.ReactNode;
}) {
  const Icon = {
    success: CircleCheck,
    info: Info,
    warning: TriangleAlert,
    destructive: CircleAlert,
    neutral: Info,
  }[tone];
  return (
    <Badge
      variant="secondary"
      className="mv-status"
      data-tone={tone}
      data-presentation={presentation}
    >
      {presentation === "dot" ? (
        <i aria-hidden />
      ) : presentation === "icon" ? (
        (icon ?? <Icon aria-hidden />)
      ) : null}
      {children}
    </Badge>
  );
}
export function InfoTip({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <TooltipProvider delayDuration={180}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button type="button" className="mv-info" aria-label={label}>
            <span aria-hidden />
          </button>
        </TooltipTrigger>
        <TooltipContent>{children}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
export function BasisChip({ children }: { children: React.ReactNode }) {
  return (
    <Badge variant="secondary">
      <Info size={12} aria-hidden />
      {children}
    </Badge>
  );
}
export function SourceChips({ sources }: { sources: readonly string[] }) {
  return (
    <span className="mv-row">
      {sources.map((s) => (
        <Badge variant="secondary" key={s}>
          {s}
        </Badge>
      ))}
    </span>
  );
}
export function ProvenanceChip({
  source,
}: {
  source: "platform-reported" | "computed by portal";
}) {
  return <Badge variant="secondary">{source}</Badge>;
}
export function AvatarLogo({
  src,
  name,
  fallback,
}: {
  src?: string;
  name: string;
  fallback?: string;
}) {
  return (
    <Avatar aria-label={name}>
      <AvatarImage src={src} alt={name} />
      <AvatarFallback>
        {fallback ?? name.slice(0, 2).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  );
}
export function AlertBanner({
  tone = "neutral",
  title,
  children,
  action,
}: {
  tone?: Tone;
  title?: React.ReactNode;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  const Icon = {
    success: CircleCheck,
    info: Info,
    warning: TriangleAlert,
    destructive: CircleAlert,
    neutral: Info,
  }[tone];
  return (
    <Alert
      className="mv-alert"
      data-tone={tone}
      role={tone === "destructive" ? "alert" : "status"}
    >
      <Icon aria-hidden />
      {title && <AlertTitle>{title}</AlertTitle>}
      <AlertDescription>
        {children}
        {action}
      </AlertDescription>
    </Alert>
  );
}
export function Spinner({ label = "Loading" }: { label?: string }) {
  return (
    <span role="status" className="mv-spinner">
      <LoaderCircle aria-hidden />
      <span className="sr-only">{label}</span>
    </span>
  );
}
export function CopyButton({
  value,
  label = "Copy",
  onError,
}: {
  value: string;
  label?: string;
  onError?: (error: unknown) => void;
}) {
  const [status, setStatus] = React.useState("");
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  React.useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Copied");
    } catch (e) {
      setStatus("Copy failed");
      onError?.(e);
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 1600);
  }
  return (
    <>
      <Button
        size={24}
        variant="ghost"
        aria-label={label}
        title={label}
        onClick={copy}
      >
        {status === "Copied" ? <Check /> : <Copy />}
      </Button>
      <span role="status" className="sr-only">
        {status}
      </span>
    </>
  );
}
export function Disclosure({
  label,
  children,
  ...props
}: React.ComponentProps<typeof Collapsible> & { label: React.ReactNode }) {
  return (
    <Collapsible {...props}>
      <CollapsibleTrigger className="mv-disclosure">
        {label}
        <ChevronRight size={14} />
      </CollapsibleTrigger>
      <CollapsibleContent>{children}</CollapsibleContent>
    </Collapsible>
  );
}
export function Breadcrumbs({
  items,
}: {
  items: readonly { label: string; href?: string }[];
}) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {items.map((item, i) => (
          <React.Fragment key={item.href ?? item.label}>
            {i > 0 && <BreadcrumbSeparator />}
            <BreadcrumbItem>
              {i === items.length - 1 || !item.href ? (
                <BreadcrumbPage>{item.label}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink href={item.href}>{item.label}</BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
export function PageHeader({
  title,
  description,
  breadcrumbs,
  action,
  badge,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  breadcrumbs?: React.ReactNode;
  action?: React.ReactNode;
  badge?: React.ReactNode;
}) {
  return (
    <header className="mv-page-header">
      {breadcrumbs}
      <div className="mv-between">
        <h1>
          {title} {badge}
        </h1>
        {action}
      </div>
      {description && <div className="mv-muted">{description}</div>}
    </header>
  );
}
export type ModalProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (v: boolean) => void;
  trigger?: React.ReactElement;
  className?: string;
};
export function Modal({
  title,
  description,
  children,
  footer,
  open,
  onOpenChange,
  trigger,
  className,
}: ModalProps) {
  const infoId = React.useId();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent
        className={className}
        aria-describedby={description ? infoId : undefined}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && (
            <DialogDescription id={infoId}>{description}</DialogDescription>
          )}
        </DialogHeader>
        {children}
        {footer && <DialogFooter>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}
export function ConfirmationDialog({
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  destructive = false,
  ...props
}: Omit<ModalProps, "footer"> & {
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  destructive?: boolean;
}) {
  return (
    <Modal
      {...props}
      footer={
        <>
          <DialogClose asChild>
            <Button variant="secondary">{cancelLabel}</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button
              variant={destructive ? "destructive" : "primary"}
              onClick={onConfirm}
            >
              {confirmLabel}
            </Button>
          </DialogClose>
        </>
      }
    />
  );
}
export function SideInspector({
  open,
  onOpenChange,
  title,
  description,
  children,
}: ModalProps) {
  const id = React.useId();
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent aria-describedby={description ? id : undefined}>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          {description && (
            <SheetDescription id={id}>{description}</SheetDescription>
          )}
        </SheetHeader>
        <div className="mv-pad">{children}</div>
      </SheetContent>
    </Sheet>
  );
}
export function PageSkeleton({
  variant = "module",
  label = "Loading",
}: {
  variant?: "module" | "team";
  label?: string;
}) {
  return (
    <div className="mv-skeleton">
      <span className="sr-only" role="status">
        {label}
      </span>
      <div aria-hidden className="mv-stack">
        <div>
          <Skeleton className="mv-skeleton-title" />
          {variant === "module" && <Skeleton className="mv-skeleton-sub" />}
        </div>
        {variant === "module" && (
          <div className="mv-skeleton-tiles">
            {[0, 1, 2, 3].map((n) => (
              <Skeleton key={n} />
            ))}
          </div>
        )}
        <Skeleton className="mv-skeleton-panel" />
      </div>
    </div>
  );
}
type StateProps = {
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
};
function StatePanel({
  kind,
  title,
  description,
  action,
  className,
}: StateProps & { kind: string }) {
  return (
    <div
      className={cn("mv-state", className)}
      role={kind === "error" ? "alert" : "status"}
    >
      <span className="mv-state-art" aria-hidden data-kind={kind} />
      <div>
        <h2>{title}</h2>
        {description && <div className="mv-muted">{description}</div>}
      </div>
      {action}
    </div>
  );
}
export function EmptyState(
  props: StateProps & { art?: "folder" | "search" | "receipt" | "connection" },
) {
  return <StatePanel kind={props.art ?? "folder"} {...props} />;
}
export function ErrorState(props: StateProps) {
  return <StatePanel kind="error" {...props} />;
}
export function NoAccessState(props: StateProps) {
  return <StatePanel kind="lock" {...props} />;
}
export function ReconnectState(props: StateProps) {
  return <StatePanel kind="plug" {...props} />;
}
export function LoadingState({
  label = "Loading",
  layout,
}: {
  label?: string;
  layout?: "module" | "team";
}) {
  return layout ? (
    <PageSkeleton label={label} variant={layout} />
  ) : (
    <p role="status">{label}</p>
  );
}
export function AdsPageState({
  state,
  children,
  title,
  description,
  action,
}: {
  state:
    | "ready"
    | "empty"
    | "unlinked"
    | "syncing"
    | "lost"
    | "viewer"
    | "withheld"
    | "off";
  children?: React.ReactNode;
} & Partial<StateProps>) {
  switch (state) {
    case "ready":
      return <>{children}</>;
    case "empty":
      return (
        <EmptyState
          title={title ?? "No data yet"}
          description={description}
          action={action}
        />
      );
    case "syncing":
      return (
        <LoadingState
          layout="module"
          label={title ?? "Syncing advertising data"}
        />
      );
    case "unlinked":
    case "lost":
      return (
        <ReconnectState
          title={title ?? "Connect an ad platform"}
          description={description}
          action={action}
        />
      );
    default:
      return (
        <>
          <AlertBanner title={title}>
            {description ??
              {
                viewer: "View-only access",
                withheld: "Figures withheld",
                off: "Recommendations are off",
              }[state]}
          </AlertBanner>
          {children}
        </>
      );
  }
}

export function TrendBadge({
  direction,
  children,
  strong = false,
}: {
  direction: "increase" | "decrease";
  children: React.ReactNode;
  strong?: boolean;
}) {
  const Icon = direction === "increase" ? ChevronUp : ChevronDown;
  return (
    <Badge
      variant="secondary"
      className="mv-trend"
      data-strong={strong}
      data-tone={direction === "increase" ? "success" : "destructive"}
    >
      <Icon aria-hidden />
      <span className="sr-only">{direction} </span>
      {children}
    </Badge>
  );
}
