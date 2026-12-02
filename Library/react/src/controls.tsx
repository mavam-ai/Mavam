"use client";
import * as React from "react";
import {
  Check,
  ChevronDown,
  ChevronsUpDown,
  Minus,
  Plus,
  Search,
  X,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "./ui/select";
import { Popover, PopoverTrigger, PopoverContent } from "./ui/popover";
import {
  Command,
  CommandInput,
  CommandItem,
  CommandGroup,
  CommandEmpty,
  CommandList,
} from "./ui/command";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "./ui/input-otp";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "./ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { cn } from "./utils";

export type ControlSize = 24 | 28 | 32 | 36;
export type Choice = {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: React.ReactNode;
};
export type Action = { label: string; run: () => void; disabled?: boolean };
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

export function SelectField({
  label,
  options,
  value,
  onValueChange,
  disabled,
  invalid,
  size = 32,
  icon,
  placeholder,
  prepend,
  id,
}: ChoiceProps) {
  return (
    <Select value={value} onValueChange={onValueChange} disabled={disabled}>
      <SelectTrigger
        id={id}
        aria-label={label}
        aria-invalid={invalid}
        data-height={size}
      >
        {icon}
        {prepend && <span className="mv-muted">{label}:</span>}
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value} disabled={o.disabled}>
            {o.icon}
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
export function Combobox({
  label,
  options,
  value,
  onValueChange,
  disabled,
  invalid,
  size = 32,
  icon,
  placeholder = "Select…",
  prepend,
  id,
}: ChoiceProps) {
  const [open, setOpen] = React.useState(false);
  const listId = React.useId();
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          role="combobox"
          aria-label={label}
          aria-controls={listId}
          aria-expanded={open}
          aria-invalid={invalid}
          disabled={disabled}
          variant="outline"
          size={size}
          className="mv-combo"
        >
          {icon}
          {prepend && <span className="mv-muted">{label}:</span>}
          {options.find((o) => o.value === value)?.label ?? placeholder}
          <ChevronsUpDown size={14} />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="p-0">
        <Command>
          <CommandInput aria-label={label} placeholder="Search…" />
          <CommandList id={listId}>
            <CommandEmpty>No matches</CommandEmpty>
            <CommandGroup>
              {options.map((o) => (
                <CommandItem
                  key={o.value}
                  value={o.value}
                  keywords={[o.label]}
                  disabled={o.disabled}
                  onSelect={() => {
                    onValueChange(o.value);
                    setOpen(false);
                  }}
                >
                  {o.icon}
                  {o.label}
                  {o.value === value && <Check size={14} />}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
export function FieldWrapper({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  children: (props: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby"?: string;
  }) => React.ReactNode;
}) {
  const id = React.useId(),
    note = error || hint;
  return (
    <div className="mv-field">
      <Label htmlFor={id}>{label}</Label>
      {children({
        id,
        "aria-invalid": !!error,
        "aria-describedby": note ? id + "-note" : undefined,
      })}
      {note && (
        <small aria-live="polite" id={id + "-note"} className={error ? "mv-error" : "mv-muted"}>
          {note}
        </small>
      )}
    </div>
  );
}
type TextFieldProps = Omit<React.ComponentProps<"input">, "size"> & {
  size?: ControlSize;
  icon?: React.ReactNode;
  prepend?: string;
};
export function TextInput({
  size = 32,
  icon,
  prepend,
  ...props
}: TextFieldProps) {
  return (
    <div className="mv-input-shell" data-disabled={props.disabled || undefined}>
      {icon}
      {prepend && <span className="mv-muted">{prepend}</span>}
      <Input {...props} data-height={size} />
    </div>
  );
}
export function SearchInput({
  value,
  onValueChange,
  label = "Search",
  size = 32,
  ...props
}: Omit<TextFieldProps, "value" | "onChange" | "type" | "icon" | "prepend"> & {
  value: string;
  onValueChange: (value: string) => void;
  label?: string;
}) {
  const ref = React.useRef<HTMLInputElement>(null);
  return (
    <div className="mv-search" data-disabled={props.disabled || undefined}>
      <Search size={14} aria-hidden />
      <Input
        {...props}
        ref={ref}
        data-height={size}
        type="search"
        aria-label={label}
        placeholder={props.placeholder ?? label}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
      />
      {value && (
        <Button
          size={24}
          variant="ghost"
          disabled={props.disabled || props.readOnly}
          aria-label="Clear search"
          onClick={() => {
            onValueChange("");
            ref.current?.focus();
          }}
        >
          <X size={12} />
        </Button>
      )}
    </div>
  );
}
export function NumberInput({
  value,
  onValueChange,
  min,
  max,
  step = 1,
  label,
  size = 32,
  ...props
}: Omit<
  TextFieldProps,
  "value" | "onChange" | "type" | "min" | "max" | "step" | "icon" | "prepend"
> & {
  label: string;
  value: number | "";
  onValueChange: (v: number | "") => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  const input = React.useRef<HTMLInputElement>(null);
  function change(direction: number) {
    const el = input.current;
    if (!el) return;
    if (direction > 0) el.stepUp();
    else el.stepDown();
    onValueChange(el.value === "" ? "" : el.valueAsNumber);
  }
  return (
    <div className="mv-stepper">
      <Button
        size={size}
        variant="secondary"
        aria-label={"Decrease " + label}
        disabled={
          props.disabled ||
          props.readOnly ||
          (value !== "" && min !== undefined && value <= min)
        }
        onClick={() => change(-1)}
      >
        <Minus />
      </Button>
      <Input
        {...props}
        data-height={size}
        type="number"
        ref={input}
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) =>
          onValueChange(e.target.value === "" ? "" : e.target.valueAsNumber)
        }
      />
      <Button
        size={size}
        variant="secondary"
        aria-label={"Increase " + label}
        disabled={
          props.disabled ||
          props.readOnly ||
          (value !== "" && max !== undefined && value >= max)
        }
        onClick={() => change(1)}
      >
        <Plus />
      </Button>
    </div>
  );
}
export function CodeInput({
  label = "Verification code",
  length = 6,
  ...props
}: Omit<
  React.ComponentProps<typeof InputOTP>,
  "maxLength" | "children" | "render"
> & { length?: number; label?: string }) {
  return (
    <InputOTP
      maxLength={length}
      pattern="[0-9]*"
      inputMode="numeric"
      autoComplete="one-time-code"
      aria-label={label}
      {...props}
    >
      <InputOTPGroup>
        {Array.from({ length }, (_, i) => (
          <InputOTPSlot index={i} key={i} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  );
}
export function SplitButton({
  primary,
  items,
  variant = "primary",
  size = 32,
  menuLabel = "More actions",
}: {
  primary: Action;
  items: Action[];
  variant?: "primary" | "secondary";
  size?: 28 | 32;
  menuLabel?: string;
}) {
  return (
    <div className="mv-split">
      <Button
        size={size}
        variant={variant}
        disabled={primary.disabled}
        onClick={primary.run}
      >
        {primary.label}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            size={size}
            variant={variant}
            disabled={!items.some((i) => !i.disabled)}
            aria-label={menuLabel}
          >
            <ChevronDown size={10} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {items.map((i) => (
            <DropdownMenuItem
              key={i.label}
              disabled={i.disabled}
              onSelect={i.run}
            >
              {i.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
export function SegmentedTabs({
  value,
  onValueChange,
  options,
  label,
  size = 32,
  shape = "pill",
  panels,
}: {
  value: string;
  onValueChange: (v: string) => void;
  options: readonly Choice[];
  label: string;
  size?: ControlSize;
  shape?: "pill" | "rounded";
  panels?: Record<string, React.ReactNode>;
}) {
  return (
    <Tabs value={value} onValueChange={onValueChange}>
      <TabsList
        aria-label={label}
        data-height={size}
        className={cn("mv-segments", shape === "pill" && "mv-pill")}
      >
        {options.map((o) => (
          <TabsTrigger value={o.value} key={o.value} disabled={o.disabled}>
            {o.icon}
            {o.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {panels &&
        options.map((o) => (
          <TabsContent key={o.value} value={o.value}>
            {panels[o.value]}
          </TabsContent>
        ))}
    </Tabs>
  );
}
export function Form({
  children,
  onSubmit,
  ...props
}: Omit<React.ComponentProps<"form">, "onSubmit"> & {
  onSubmit: (values: FormData, event: React.FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form
      {...props}
      className={cn("mv-form", props.className)}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(new FormData(e.currentTarget), e);
      }}
    >
      {children}
    </form>
  );
}
