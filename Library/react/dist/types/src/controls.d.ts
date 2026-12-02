import * as React from "react";
import { InputOTP } from "./ui/input-otp";
export type ControlSize = 24 | 28 | 32 | 36;
export type Choice = {
    value: string;
    label: string;
    disabled?: boolean;
    icon?: React.ReactNode;
};
export type Action = {
    label: string;
    run: () => void;
    disabled?: boolean;
};
export type ChoiceProps = {
    label: string;
    options: readonly Choice[];
    value: string;
    onValueChange: (value: string) => void;
    disabled?: boolean;
    invalid?: boolean;
    size?: ControlSize;
    icon?: React.ReactNode;
    placeholder?: string;
    prepend?: boolean;
    id?: string;
};
export declare function SelectField({ label, options, value, onValueChange, disabled, invalid, size, icon, placeholder, prepend, id, }: ChoiceProps): React.JSX.Element;
export declare function Combobox({ label, options, value, onValueChange, disabled, invalid, size, icon, placeholder, prepend, id, }: ChoiceProps): React.JSX.Element;
export declare function FieldWrapper({ label, hint, error, children, }: {
    label: string;
    hint?: React.ReactNode;
    error?: React.ReactNode;
    children: (props: {
        id: string;
        "aria-invalid": boolean;
        "aria-describedby"?: string;
    }) => React.ReactNode;
}): React.JSX.Element;
type TextFieldProps = Omit<React.ComponentProps<"input">, "size"> & {
    size?: ControlSize;
    icon?: React.ReactNode;
    prepend?: string;
};
export declare function TextInput({ size, icon, prepend, ...props }: TextFieldProps): React.JSX.Element;
export declare function SearchInput({ value, onValueChange, label, size, ...props }: Omit<TextFieldProps, "value" | "onChange" | "type" | "icon" | "prepend"> & {
    value: string;
    onValueChange: (value: string) => void;
    label?: string;
}): React.JSX.Element;
export declare function NumberInput({ value, onValueChange, min, max, step, label, size, ...props }: Omit<TextFieldProps, "value" | "onChange" | "type" | "min" | "max" | "step" | "icon" | "prepend"> & {
    label: string;
    value: number | "";
    onValueChange: (v: number | "") => void;
    min?: number;
    max?: number;
    step?: number;
}): React.JSX.Element;
export declare function CodeInput({ label, length, ...props }: Omit<React.ComponentProps<typeof InputOTP>, "maxLength" | "children" | "render"> & {
    length?: number;
    label?: string;
}): React.JSX.Element;
export declare function SplitButton({ primary, items, variant, size, menuLabel, }: {
    primary: Action;
    items: Action[];
    variant?: "primary" | "secondary";
    size?: 28 | 32;
    menuLabel?: string;
}): React.JSX.Element;
export declare function SegmentedTabs({ value, onValueChange, options, label, size, shape, panels, }: {
    value: string;
    onValueChange: (v: string) => void;
    options: readonly Choice[];
    label: string;
    size?: ControlSize;
    shape?: "pill" | "rounded";
    panels?: Record<string, React.ReactNode>;
}): React.JSX.Element;
export declare function Form({ children, onSubmit, ...props }: Omit<React.ComponentProps<"form">, "onSubmit"> & {
    onSubmit: (values: FormData, event: React.FormEvent<HTMLFormElement>) => void;
}): React.JSX.Element;
export {};
