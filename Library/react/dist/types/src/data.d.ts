import * as React from "react";
import { type Choice } from "./controls";
export declare function Pagination({ page, pageSize, total, onPageChange, onPageSizeChange, sizes, summary, }: {
    page: number;
    pageSize: number;
    total: number;
    onPageChange: (p: number) => void;
    onPageSizeChange?: (n: number) => void;
    sizes?: readonly number[];
    summary?: React.ReactNode;
}): React.JSX.Element;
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
export declare function DataTable<T>({ label, rows, columns, getRowId, actions, onSelectionChange, freezeFirst, resize, layout, pageSizes, initialPageSize, showTotals, summary, empty, maxHeight, }: DataTableProps<T>): React.JSX.Element;
export declare function ColumnPicker({ columns, visible, onChange, label, }: {
    columns: readonly (Choice & {
        required?: boolean;
    })[];
    visible: readonly string[];
    onChange: (ids: string[]) => void;
    label?: string;
}): React.JSX.Element;
export declare function TableToolbar({ children, actions, label, }: {
    label?: string;
    children: React.ReactNode;
    actions?: React.ReactNode;
}): React.JSX.Element;
export declare function FilterBar({ children, filters, onClear, }: {
    children?: React.ReactNode;
    filters: readonly {
        id: string;
        label: string;
        remove: () => void;
    }[];
    onClear?: () => void;
}): React.JSX.Element;
export declare function DateRange({ label, start, end, onApply, }: {
    label?: string;
    start: string;
    end: string;
    onApply: (start: string, end: string) => void;
}): React.JSX.Element;
export declare function SavedViews({ views, value, onSelect, onSave, onDelete, }: {
    views: readonly Choice[];
    value: string;
    onSelect: (id: string) => void;
    onSave: (name: string) => void | Promise<void>;
    onDelete?: (id: string) => void;
}): React.JSX.Element;
