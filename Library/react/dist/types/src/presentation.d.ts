import * as React from "react";
import { Collapsible } from "./ui/collapsible";
export type Tone = "success" | "info" | "warning" | "destructive" | "neutral";
export declare function StatusBadge({ tone, children, presentation, icon, }: {
    tone?: Tone;
    children: React.ReactNode;
    presentation?: "label" | "icon" | "dot";
    icon?: React.ReactNode;
}): React.JSX.Element;
export declare function InfoTip({ label, children, }: {
    label: string;
    children: React.ReactNode;
}): React.JSX.Element;
export declare function BasisChip({ children }: {
    children: React.ReactNode;
}): React.JSX.Element;
export declare function SourceChips({ sources }: {
    sources: readonly string[];
}): React.JSX.Element;
export declare function ProvenanceChip({ source, }: {
    source: "platform-reported" | "computed by portal";
}): React.JSX.Element;
export declare function AvatarLogo({ src, name, fallback, }: {
    src?: string;
    name: string;
    fallback?: string;
}): React.JSX.Element;
export declare function AlertBanner({ tone, title, children, action, }: {
    tone?: Tone;
    title?: React.ReactNode;
    children: React.ReactNode;
    action?: React.ReactNode;
}): React.JSX.Element;
export declare function Spinner({ label }: {
    label?: string;
}): React.JSX.Element;
export declare function CopyButton({ value, label, onError, }: {
    value: string;
    label?: string;
    onError?: (error: unknown) => void;
}): React.JSX.Element;
export declare function Disclosure({ label, children, ...props }: React.ComponentProps<typeof Collapsible> & {
    label: React.ReactNode;
}): React.JSX.Element;
export declare function Breadcrumbs({ items, }: {
    items: readonly {
        label: string;
        href?: string;
    }[];
}): React.JSX.Element;
export declare function PageHeader({ title, description, breadcrumbs, action, badge, }: {
    title: React.ReactNode;
    description?: React.ReactNode;
    breadcrumbs?: React.ReactNode;
    action?: React.ReactNode;
    badge?: React.ReactNode;
}): React.JSX.Element;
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
export declare function Modal({ title, description, children, footer, open, onOpenChange, trigger, className, }: ModalProps): React.JSX.Element;
export declare function ConfirmationDialog({ confirmLabel, cancelLabel, onConfirm, destructive, ...props }: Omit<ModalProps, "footer"> & {
    confirmLabel?: string;
    cancelLabel?: string;
    onConfirm: () => void;
    destructive?: boolean;
}): React.JSX.Element;
export declare function SideInspector({ open, onOpenChange, title, description, children, }: ModalProps): React.JSX.Element;
export declare function PageSkeleton({ variant, label, }: {
    variant?: "module" | "team";
    label?: string;
}): React.JSX.Element;
type StateProps = {
    title: string;
    description?: React.ReactNode;
    action?: React.ReactNode;
    className?: string;
};
export declare function EmptyState(props: StateProps & {
    art?: "folder" | "search" | "receipt" | "connection";
}): React.JSX.Element;
export declare function ErrorState(props: StateProps): React.JSX.Element;
export declare function NoAccessState(props: StateProps): React.JSX.Element;
export declare function ReconnectState(props: StateProps): React.JSX.Element;
export declare function LoadingState({ label, layout, }: {
    label?: string;
    layout?: "module" | "team";
}): React.JSX.Element;
export declare function AdsPageState({ state, children, title, description, action, }: {
    state: "ready" | "empty" | "unlinked" | "syncing" | "lost" | "viewer" | "withheld" | "off";
    children?: React.ReactNode;
} & Partial<StateProps>): React.JSX.Element;
export declare function TrendBadge({ direction, children, strong, }: {
    direction: "increase" | "decrease";
    children: React.ReactNode;
    strong?: boolean;
}): React.JSX.Element;
export {};
