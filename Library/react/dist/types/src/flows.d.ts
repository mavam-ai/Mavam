import * as React from "react";
import { SelectField, TextInput, type Choice, type Action } from "./controls";
import { DataTable } from "./data";
export declare function ScopeBar(props: React.ComponentProps<typeof SelectField>): React.JSX.Element;
export type NavGroup = {
    label: string;
    items: readonly {
        label: string;
        href: string;
        icon?: React.ReactNode;
    }[];
};
export declare function PageShell({ groups, active, children, footer, brand, collapsed, onCollapsedChange, }: {
    groups: readonly NavGroup[];
    active: string;
    children: React.ReactNode;
    footer?: React.ReactNode;
    brand?: "merchant" | "lender";
    collapsed?: boolean;
    onCollapsedChange?: (v: boolean) => void;
}): React.JSX.Element;
export type ActionItem = {
    id: string;
    title: string;
    description?: React.ReactNode;
    badge?: React.ReactNode;
    details?: React.ReactNode;
    action?: Action;
};
export declare function ActionList({ title, items, }: {
    title: string;
    items: readonly ActionItem[];
}): React.JSX.Element;
export declare function ActivityTimeline({ title, events, }: {
    title?: string;
    events: readonly ActionItem[];
}): React.JSX.Element;
export declare function AccessLog<T>(props: React.ComponentProps<typeof DataTable<T>>): React.JSX.Element;
export declare function RecommendationCard({ title, children, status, onApprove, onDismiss, }: {
    title: string;
    children?: React.ReactNode;
    status?: "open" | "approved" | "dismissed";
    onApprove: () => void;
    onDismiss: () => void;
}): React.JSX.Element;
export declare function RequestApprovalCard(props: React.ComponentProps<typeof RecommendationCard>): React.JSX.Element;
export declare function ConnectCard({ provider, connected, action, children, logo, }: {
    provider: string;
    connected: boolean;
    action: Action;
    children?: React.ReactNode;
    logo?: React.ReactNode;
}): React.JSX.Element;
export declare function ConsentPanel({ permissions, accepted, onChange, }: {
    permissions: readonly string[];
    accepted: boolean;
    onChange: (v: boolean) => void;
}): React.JSX.Element;
export declare function ChoosePreviewApply({ label, options, preview, onApply, permissions, }: {
    label: string;
    options: Choice[];
    preview: (value: string) => React.ReactNode;
    onApply: (value: string) => Promise<void> | void;
    permissions?: string[];
}): React.JSX.Element;
export declare function ConnectFlow(props: React.ComponentProps<typeof ChoosePreviewApply> & {
    permissions: string[];
}): React.JSX.Element;
export type Grant = "none" | "viewer" | "manager";
export declare function RoleMatrix({ modules, grants, onChange, }: {
    modules: readonly Choice[];
    grants: Record<string, Grant>;
    onChange: (v: Record<string, Grant>) => void;
}): React.JSX.Element;
type Invite = {
    email: string;
    grants: Record<string, Grant>;
};
export declare function InviteDialog({ open, onOpenChange, modules, onApply, member, }: {
    open: boolean;
    onOpenChange: (v: boolean) => void;
    modules: Choice[];
    onApply: (v: Invite) => void | Promise<void>;
    member?: Invite;
}): React.JSX.Element;
export type Member = Invite & {
    id: string;
    name: string;
    role: string;
    active?: boolean;
};
export declare function MembersTable({ members, modules, onEdit, onRemove, promotions, }: {
    members: Member[];
    modules: Choice[];
    onEdit: (m: Member) => void;
    promotions?: (m: Member) => Action[];
    onRemove?: (m: Member) => void;
}): React.JSX.Element;
export declare function OrganizationChooser({ organizations, value, onSelect, onCreate, onSignOut, }: {
    organizations: Choice[];
    value: string;
    onSelect: (v: string) => void;
    onCreate?: () => void;
    onSignOut?: () => void;
}): React.JSX.Element;
export declare function EntryInput(props: React.ComponentProps<typeof TextInput>): React.JSX.Element;
export declare function SignInCard({ step, onSubmit, onResend, error, onPasskey, onChangeAccount, resendAfter, remember, onRememberChange, busy, }: {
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
}): React.JSX.Element;
export {};
