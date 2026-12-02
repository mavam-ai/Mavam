"use client";

// src/utils.ts
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...values) {
  return twMerge(clsx(values));
}

// src/ui/accordion.tsx
import { ChevronDownIcon } from "lucide-react";
import { Accordion as AccordionPrimitive } from "radix-ui";
import { jsx, jsxs } from "react/jsx-runtime";
function Accordion({
  ...props
}) {
  return /* @__PURE__ */ jsx(AccordionPrimitive.Root, { "data-mv-ui": "", "data-slot": "accordion", ...props });
}
function AccordionItem({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    AccordionPrimitive.Item,
    {
      "data-mv-ui": "",
      "data-slot": "accordion-item",
      className: cn("border-b last:border-b-0", className),
      ...props
    }
  );
}
function AccordionTrigger({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx(AccordionPrimitive.Header, { className: "flex", children: /* @__PURE__ */ jsxs(
    AccordionPrimitive.Trigger,
    {
      "data-mv-ui": "",
      "data-slot": "accordion-trigger",
      className: cn(
        "flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsx(ChevronDownIcon, { className: "pointer-events-none size-4 shrink-0 translate-y-0.5 text-muted-foreground transition-transform duration-200" })
      ]
    }
  ) });
}
function AccordionContent({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    AccordionPrimitive.Content,
    {
      "data-mv-ui": "",
      "data-slot": "accordion-content",
      className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
      ...props,
      children: /* @__PURE__ */ jsx("div", { className: cn("pt-0 pb-4", className), children })
    }
  );
}

// src/ui/alert.tsx
import { cva } from "class-variance-authority";
import { jsx as jsx2 } from "react/jsx-runtime";
var alertVariants = cva(
  "relative grid w-full grid-cols-[0_1fr] items-start gap-y-0.5 rounded-lg border px-4 py-3 text-sm has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive: "bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 [&>svg]:text-current"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Alert({
  className,
  variant,
  ...props
}) {
  return /* @__PURE__ */ jsx2(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "alert",
      role: "alert",
      className: cn(alertVariants({ variant }), className),
      ...props
    }
  );
}
function AlertTitle({ className, ...props }) {
  return /* @__PURE__ */ jsx2(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "alert-title",
      className: cn(
        "col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight",
        className
      ),
      ...props
    }
  );
}
function AlertDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx2(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "alert-description",
      className: cn(
        "col-start-2 grid justify-items-start gap-1 text-sm text-muted-foreground [&_p]:leading-relaxed",
        className
      ),
      ...props
    }
  );
}

// src/ui/avatar.tsx
import { Avatar as AvatarPrimitive } from "radix-ui";
import { jsx as jsx3 } from "react/jsx-runtime";
function Avatar({
  className,
  size = "default",
  ...props
}) {
  return /* @__PURE__ */ jsx3(
    AvatarPrimitive.Root,
    {
      "data-mv-ui": "",
      "data-slot": "avatar",
      "data-size": size,
      className: cn(
        "group/avatar relative flex size-8 shrink-0 overflow-hidden rounded-full select-none data-[size=lg]:size-10 data-[size=sm]:size-6",
        className
      ),
      ...props
    }
  );
}
function AvatarImage({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx3(
    AvatarPrimitive.Image,
    {
      "data-mv-ui": "",
      "data-slot": "avatar-image",
      className: cn("aspect-square size-full", className),
      ...props
    }
  );
}
function AvatarFallback({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx3(
    AvatarPrimitive.Fallback,
    {
      "data-mv-ui": "",
      "data-slot": "avatar-fallback",
      className: cn(
        "flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs",
        className
      ),
      ...props
    }
  );
}
function AvatarBadge({ className, ...props }) {
  return /* @__PURE__ */ jsx3(
    "span",
    {
      "data-mv-ui": "",
      "data-slot": "avatar-badge",
      className: cn(
        "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-background select-none",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2",
        "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",
        className
      ),
      ...props
    }
  );
}
function AvatarGroup({ className, ...props }) {
  return /* @__PURE__ */ jsx3(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "avatar-group",
      className: cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
        className
      ),
      ...props
    }
  );
}
function AvatarGroupCount({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx3(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "avatar-group-count",
      className: cn(
        "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm text-muted-foreground ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
        className
      ),
      ...props
    }
  );
}

// src/ui/badge.tsx
import { cva as cva2 } from "class-variance-authority";
import { Slot } from "radix-ui";
import { jsx as jsx4 } from "react/jsx-runtime";
var badgeVariants = cva2(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        "secondary-blue": "bg-primary/15 text-primary",
        default: "bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "bg-destructive text-white focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40 [a&]:hover:bg-destructive/90",
        outline: "border-border text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        ghost: "[a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        link: "text-primary underline-offset-4 [a&]:hover:underline"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot.Root : "span";
  return /* @__PURE__ */ jsx4(
    Comp,
    {
      "data-mv-ui": "",
      "data-slot": "badge",
      "data-variant": variant,
      className: cn(badgeVariants({ variant }), className),
      ...props
    }
  );
}

// src/ui/breadcrumb.tsx
import { ChevronRight, MoreHorizontal } from "lucide-react";
import { Slot as Slot2 } from "radix-ui";
import { jsx as jsx5, jsxs as jsxs2 } from "react/jsx-runtime";
function Breadcrumb({ ...props }) {
  return /* @__PURE__ */ jsx5(
    "nav",
    {
      "aria-label": "breadcrumb",
      "data-mv-ui": "",
      "data-slot": "breadcrumb",
      ...props
    }
  );
}
function BreadcrumbList({ className, ...props }) {
  return /* @__PURE__ */ jsx5(
    "ol",
    {
      "data-mv-ui": "",
      "data-slot": "breadcrumb-list",
      className: cn(
        "flex flex-wrap items-center gap-1.5 text-sm break-words text-muted-foreground sm:gap-2.5",
        className
      ),
      ...props
    }
  );
}
function BreadcrumbItem({ className, ...props }) {
  return /* @__PURE__ */ jsx5(
    "li",
    {
      "data-mv-ui": "",
      "data-slot": "breadcrumb-item",
      className: cn("inline-flex items-center gap-1.5", className),
      ...props
    }
  );
}
function BreadcrumbLink({
  asChild,
  className,
  ...props
}) {
  const Comp = asChild ? Slot2.Root : "a";
  return /* @__PURE__ */ jsx5(
    Comp,
    {
      "data-mv-ui": "",
      "data-slot": "breadcrumb-link",
      className: cn("transition-colors hover:text-foreground", className),
      ...props
    }
  );
}
function BreadcrumbPage({ className, ...props }) {
  return /* @__PURE__ */ jsx5(
    "span",
    {
      "data-mv-ui": "",
      "data-slot": "breadcrumb-page",
      role: "link",
      "aria-disabled": "true",
      "aria-current": "page",
      className: cn("font-normal text-foreground", className),
      ...props
    }
  );
}
function BreadcrumbSeparator({
  children,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx5(
    "li",
    {
      "data-mv-ui": "",
      "data-slot": "breadcrumb-separator",
      role: "presentation",
      "aria-hidden": "true",
      className: cn("[&>svg]:size-3.5", className),
      ...props,
      children: children ?? /* @__PURE__ */ jsx5(ChevronRight, {})
    }
  );
}
function BreadcrumbEllipsis({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs2(
    "span",
    {
      "data-mv-ui": "",
      "data-slot": "breadcrumb-ellipsis",
      role: "presentation",
      "aria-hidden": "true",
      className: cn("flex size-9 items-center justify-center", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx5(MoreHorizontal, { className: "size-4" }),
        /* @__PURE__ */ jsx5("span", { className: "sr-only", children: "More" })
      ]
    }
  );
}

// src/ui/button.tsx
import { cva as cva3 } from "class-variance-authority";
import { Slot as Slot3 } from "radix-ui";
import { jsx as jsx6 } from "react/jsx-runtime";
var buttonVariants = cva3(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary-strong",
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        24: "h-6 gap-1 px-2 text-xs",
        28: "h-7 gap-1 px-2.5",
        32: "h-8 gap-1.5 px-2.5",
        36: "h-9 gap-1.5 px-3",
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot3.Root : "button";
  return /* @__PURE__ */ jsx6(
    Comp,
    {
      "data-mv-ui": "",
      "data-slot": "button",
      "data-mv-button": "",
      type: asChild ? void 0 : "button",
      "data-variant": variant,
      "data-size": size,
      className: cn(buttonVariants({ variant, size, className })),
      ...props
    }
  );
}

// src/ui/card.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsx7(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "card",
      className: cn(
        "flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm",
        className
      ),
      ...props
    }
  );
}
function CardHeader({ className, ...props }) {
  return /* @__PURE__ */ jsx7(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "card-header",
      className: cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className
      ),
      ...props
    }
  );
}
function CardTitle({ className, ...props }) {
  return /* @__PURE__ */ jsx7(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "card-title",
      className: cn("leading-none font-semibold", className),
      ...props
    }
  );
}
function CardDescription({ className, ...props }) {
  return /* @__PURE__ */ jsx7(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "card-description",
      className: cn("text-sm text-muted-foreground", className),
      ...props
    }
  );
}
function CardAction({ className, ...props }) {
  return /* @__PURE__ */ jsx7(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "card-action",
      className: cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      ),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ jsx7(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "card-content",
      className: cn("px-6", className),
      ...props
    }
  );
}
function CardFooter({ className, ...props }) {
  return /* @__PURE__ */ jsx7(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "card-footer",
      className: cn("flex items-center px-6 [.border-t]:pt-6", className),
      ...props
    }
  );
}

// src/ui/checkbox.tsx
import { CheckIcon, MinusIcon } from "lucide-react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import { jsx as jsx8, jsxs as jsxs3 } from "react/jsx-runtime";
function Checkbox({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx8(
    CheckboxPrimitive.Root,
    {
      "data-mv-ui": "",
      "data-slot": "checkbox",
      className: cn(
        "peer size-4 shrink-0 rounded-[4px] border border-input shadow-xs transition-shadow outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:bg-input/30 dark:aria-invalid:ring-destructive/40 dark:data-[state=checked]:bg-primary",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxs3(
        CheckboxPrimitive.Indicator,
        {
          "data-mv-ui": "",
          "data-slot": "checkbox-indicator",
          className: "grid place-content-center text-current transition-none",
          children: [
            /* @__PURE__ */ jsx8(MinusIcon, { className: "mv-check-mixed size-3.5" }),
            /* @__PURE__ */ jsx8(CheckIcon, { className: "mv-check-on size-3.5" })
          ]
        }
      )
    }
  );
}

// src/ui/collapsible.tsx
import { Collapsible as CollapsiblePrimitive } from "radix-ui";
import { jsx as jsx9 } from "react/jsx-runtime";
function Collapsible({
  ...props
}) {
  return /* @__PURE__ */ jsx9(
    CollapsiblePrimitive.Root,
    {
      "data-mv-ui": "",
      "data-slot": "collapsible",
      ...props
    }
  );
}
function CollapsibleTrigger({
  ...props
}) {
  return /* @__PURE__ */ jsx9(
    CollapsiblePrimitive.CollapsibleTrigger,
    {
      "data-mv-ui": "",
      "data-slot": "collapsible-trigger",
      ...props
    }
  );
}
function CollapsibleContent({
  ...props
}) {
  return /* @__PURE__ */ jsx9(
    CollapsiblePrimitive.CollapsibleContent,
    {
      "data-mv-ui": "",
      "data-slot": "collapsible-content",
      ...props
    }
  );
}

// src/ui/command.tsx
import { Command as CommandPrimitive } from "cmdk";
import { SearchIcon } from "lucide-react";

// src/ui/dialog.tsx
import { XIcon } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { jsx as jsx10, jsxs as jsxs4 } from "react/jsx-runtime";
function Dialog({
  ...props
}) {
  return /* @__PURE__ */ jsx10(DialogPrimitive.Root, { "data-mv-ui": "", "data-slot": "dialog", ...props });
}
function DialogTrigger({
  ...props
}) {
  return /* @__PURE__ */ jsx10(
    DialogPrimitive.Trigger,
    {
      "data-mv-ui": "",
      "data-slot": "dialog-trigger",
      ...props
    }
  );
}
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsx10(
    DialogPrimitive.Portal,
    {
      "data-mv-ui": "",
      "data-slot": "dialog-portal",
      ...props
    }
  );
}
function DialogClose({
  ...props
}) {
  return /* @__PURE__ */ jsx10(DialogPrimitive.Close, { "data-mv-ui": "", "data-slot": "dialog-close", ...props });
}
function DialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx10(
    DialogPrimitive.Overlay,
    {
      "data-mv-ui": "",
      "data-slot": "dialog-overlay",
      className: cn(
        "fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0",
        className
      ),
      ...props
    }
  );
}
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}) {
  return /* @__PURE__ */ jsxs4(DialogPortal, { "data-mv-ui": "", "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ jsx10(DialogOverlay, {}),
    /* @__PURE__ */ jsxs4(
      DialogPrimitive.Content,
      {
        "data-mv-ui": "",
        "data-slot": "dialog-content",
        className: cn(
          "fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-6 shadow-lg duration-200 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:max-w-lg",
          className
        ),
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxs4(
            DialogPrimitive.Close,
            {
              "data-mv-ui": "",
              "data-slot": "dialog-close",
              className: "absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsx10(XIcon, {}),
                /* @__PURE__ */ jsx10("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function DialogHeader({ className, ...props }) {
  return /* @__PURE__ */ jsx10(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs4(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      ),
      ...props,
      children: [
        children,
        showCloseButton && /* @__PURE__ */ jsx10(DialogPrimitive.Close, { asChild: true, children: /* @__PURE__ */ jsx10(Button, { variant: "outline", children: "Close" }) })
      ]
    }
  );
}
function DialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx10(
    DialogPrimitive.Title,
    {
      "data-mv-ui": "",
      "data-slot": "dialog-title",
      className: cn("text-lg leading-none font-semibold", className),
      ...props
    }
  );
}
function DialogDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx10(
    DialogPrimitive.Description,
    {
      "data-mv-ui": "",
      "data-slot": "dialog-description",
      className: cn("text-sm text-muted-foreground", className),
      ...props
    }
  );
}

// src/ui/command.tsx
import { jsx as jsx11, jsxs as jsxs5 } from "react/jsx-runtime";
function Command({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx11(
    CommandPrimitive,
    {
      "data-mv-ui": "",
      "data-slot": "command",
      className: cn(
        "flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground",
        className
      ),
      ...props
    }
  );
}
function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = true,
  ...props
}) {
  return /* @__PURE__ */ jsxs5(Dialog, { ...props, children: [
    /* @__PURE__ */ jsxs5(DialogHeader, { className: "sr-only", children: [
      /* @__PURE__ */ jsx11(DialogTitle, { children: title }),
      /* @__PURE__ */ jsx11(DialogDescription, { children: description })
    ] }),
    /* @__PURE__ */ jsx11(
      DialogContent,
      {
        className: cn("overflow-hidden p-0", className),
        showCloseButton,
        children: /* @__PURE__ */ jsx11(Command, { className: "**:data-[slot=command-input-wrapper]:h-12 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]]:px-2 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5", children })
      }
    )
  ] });
}
function CommandInput({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs5(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "command-input-wrapper",
      className: "flex h-9 items-center gap-2 border-b px-3",
      children: [
        /* @__PURE__ */ jsx11(SearchIcon, { className: "size-4 shrink-0 opacity-50" }),
        /* @__PURE__ */ jsx11(
          CommandPrimitive.Input,
          {
            "data-mv-ui": "",
            "data-slot": "command-input",
            className: cn(
              "flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
              className
            ),
            ...props
          }
        )
      ]
    }
  );
}
function CommandList({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx11(
    CommandPrimitive.List,
    {
      "data-mv-ui": "",
      "data-slot": "command-list",
      className: cn(
        "max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto",
        className
      ),
      ...props
    }
  );
}
function CommandEmpty({
  ...props
}) {
  return /* @__PURE__ */ jsx11(
    CommandPrimitive.Empty,
    {
      "data-mv-ui": "",
      "data-slot": "command-empty",
      className: "py-6 text-center text-sm",
      ...props
    }
  );
}
function CommandGroup({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx11(
    CommandPrimitive.Group,
    {
      "data-mv-ui": "",
      "data-slot": "command-group",
      className: cn(
        "overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
        className
      ),
      ...props
    }
  );
}
function CommandSeparator({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx11(
    CommandPrimitive.Separator,
    {
      "data-mv-ui": "",
      "data-slot": "command-separator",
      className: cn("-mx-1 h-px bg-border", className),
      ...props
    }
  );
}
function CommandItem({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx11(
    CommandPrimitive.Item,
    {
      "data-mv-ui": "",
      "data-slot": "command-item",
      className: cn(
        "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      ),
      ...props
    }
  );
}
function CommandShortcut({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx11(
    "span",
    {
      "data-mv-ui": "",
      "data-slot": "command-shortcut",
      className: cn(
        "ml-auto text-xs tracking-widest text-muted-foreground",
        className
      ),
      ...props
    }
  );
}

// src/ui/dropdown-menu.tsx
import { CheckIcon as CheckIcon2, ChevronRightIcon, CircleIcon } from "lucide-react";
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import { jsx as jsx12, jsxs as jsxs6 } from "react/jsx-runtime";
function DropdownMenu({
  ...props
}) {
  return /* @__PURE__ */ jsx12(
    DropdownMenuPrimitive.Root,
    {
      "data-mv-ui": "",
      "data-slot": "dropdown-menu",
      ...props
    }
  );
}
function DropdownMenuPortal({
  ...props
}) {
  return /* @__PURE__ */ jsx12(
    DropdownMenuPrimitive.Portal,
    {
      "data-mv-ui": "",
      "data-slot": "dropdown-menu-portal",
      ...props
    }
  );
}
function DropdownMenuTrigger({
  ...props
}) {
  return /* @__PURE__ */ jsx12(
    DropdownMenuPrimitive.Trigger,
    {
      "data-mv-ui": "",
      "data-slot": "dropdown-menu-trigger",
      ...props
    }
  );
}
function DropdownMenuContent({
  className,
  sideOffset = 4,
  ...props
}) {
  return /* @__PURE__ */ jsx12(DropdownMenuPrimitive.Portal, { children: /* @__PURE__ */ jsx12(
    DropdownMenuPrimitive.Content,
    {
      "data-mv-ui": "",
      "data-slot": "dropdown-menu-content",
      sideOffset,
      className: cn(
        "z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        className
      ),
      ...props
    }
  ) });
}
function DropdownMenuGroup({
  ...props
}) {
  return /* @__PURE__ */ jsx12(
    DropdownMenuPrimitive.Group,
    {
      "data-mv-ui": "",
      "data-slot": "dropdown-menu-group",
      ...props
    }
  );
}
function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}) {
  return /* @__PURE__ */ jsx12(
    DropdownMenuPrimitive.Item,
    {
      "data-mv-ui": "",
      "data-slot": "dropdown-menu-item",
      "data-inset": inset,
      "data-variant": variant,
      className: cn(
        "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground data-[variant=destructive]:*:[svg]:text-destructive!",
        className
      ),
      ...props
    }
  );
}
function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}) {
  return /* @__PURE__ */ jsxs6(
    DropdownMenuPrimitive.CheckboxItem,
    {
      "data-mv-ui": "",
      "data-slot": "dropdown-menu-checkbox-item",
      className: cn(
        "relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      ),
      checked,
      ...props,
      children: [
        /* @__PURE__ */ jsx12("span", { className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center", children: /* @__PURE__ */ jsx12(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx12(CheckIcon2, { className: "size-4" }) }) }),
        children
      ]
    }
  );
}
function DropdownMenuRadioGroup({
  ...props
}) {
  return /* @__PURE__ */ jsx12(
    DropdownMenuPrimitive.RadioGroup,
    {
      "data-mv-ui": "",
      "data-slot": "dropdown-menu-radio-group",
      ...props
    }
  );
}
function DropdownMenuRadioItem({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs6(
    DropdownMenuPrimitive.RadioItem,
    {
      "data-mv-ui": "",
      "data-slot": "dropdown-menu-radio-item",
      className: cn(
        "relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx12("span", { className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center", children: /* @__PURE__ */ jsx12(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx12(CircleIcon, { className: "size-2 fill-current" }) }) }),
        children
      ]
    }
  );
}
function DropdownMenuLabel({
  className,
  inset,
  ...props
}) {
  return /* @__PURE__ */ jsx12(
    DropdownMenuPrimitive.Label,
    {
      "data-mv-ui": "",
      "data-slot": "dropdown-menu-label",
      "data-inset": inset,
      className: cn(
        "px-2 py-1.5 text-sm font-medium data-[inset]:pl-8",
        className
      ),
      ...props
    }
  );
}
function DropdownMenuSeparator({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx12(
    DropdownMenuPrimitive.Separator,
    {
      "data-mv-ui": "",
      "data-slot": "dropdown-menu-separator",
      className: cn("-mx-1 my-1 h-px bg-border", className),
      ...props
    }
  );
}
function DropdownMenuShortcut({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx12(
    "span",
    {
      "data-mv-ui": "",
      "data-slot": "dropdown-menu-shortcut",
      className: cn(
        "ml-auto text-xs tracking-widest text-muted-foreground",
        className
      ),
      ...props
    }
  );
}
function DropdownMenuSub({
  ...props
}) {
  return /* @__PURE__ */ jsx12(
    DropdownMenuPrimitive.Sub,
    {
      "data-mv-ui": "",
      "data-slot": "dropdown-menu-sub",
      ...props
    }
  );
}
function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs6(
    DropdownMenuPrimitive.SubTrigger,
    {
      "data-mv-ui": "",
      "data-slot": "dropdown-menu-sub-trigger",
      "data-inset": inset,
      className: cn(
        "flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[inset]:pl-8 data-[state=open]:bg-accent data-[state=open]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsx12(ChevronRightIcon, { className: "ml-auto size-4" })
      ]
    }
  );
}
function DropdownMenuSubContent({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx12(
    DropdownMenuPrimitive.SubContent,
    {
      "data-mv-ui": "",
      "data-slot": "dropdown-menu-sub-content",
      className: cn(
        "z-50 min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        className
      ),
      ...props
    }
  );
}

// src/ui/field.tsx
import { useMemo } from "react";
import { cva as cva4 } from "class-variance-authority";

// src/ui/label.tsx
import { Label as LabelPrimitive } from "radix-ui";
import { jsx as jsx13 } from "react/jsx-runtime";
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx13(
    LabelPrimitive.Root,
    {
      "data-mv-ui": "",
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}

// src/ui/separator.tsx
import { Separator as SeparatorPrimitive } from "radix-ui";
import { jsx as jsx14 } from "react/jsx-runtime";
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsx14(
    SeparatorPrimitive.Root,
    {
      "data-mv-ui": "",
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}

// src/ui/field.tsx
import { jsx as jsx15, jsxs as jsxs7 } from "react/jsx-runtime";
function FieldSet({ className, ...props }) {
  return /* @__PURE__ */ jsx15(
    "fieldset",
    {
      "data-mv-ui": "",
      "data-slot": "field-set",
      className: cn(
        "flex flex-col gap-6",
        "has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        className
      ),
      ...props
    }
  );
}
function FieldLegend({
  className,
  variant = "legend",
  ...props
}) {
  return /* @__PURE__ */ jsx15(
    "legend",
    {
      "data-mv-ui": "",
      "data-slot": "field-legend",
      "data-variant": variant,
      className: cn(
        "mb-3 font-medium",
        "data-[variant=legend]:text-base",
        "data-[variant=label]:text-sm",
        className
      ),
      ...props
    }
  );
}
function FieldGroup({ className, ...props }) {
  return /* @__PURE__ */ jsx15(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "field-group",
      className: cn(
        "group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 [&>[data-slot=field-group]]:gap-4",
        className
      ),
      ...props
    }
  );
}
var fieldVariants = cva4(
  "group/field flex w-full gap-3 data-[invalid=true]:text-destructive",
  {
    variants: {
      orientation: {
        vertical: ["flex-col [&>*]:w-full [&>.sr-only]:w-auto"],
        horizontal: [
          "flex-row items-center",
          "[&>[data-slot=field-label]]:flex-auto",
          "has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px"
        ],
        responsive: [
          "flex-col @md/field-group:flex-row @md/field-group:items-center [&>*]:w-full @md/field-group:[&>*]:w-auto [&>.sr-only]:w-auto",
          "@md/field-group:[&>[data-slot=field-label]]:flex-auto",
          "@md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px"
        ]
      }
    },
    defaultVariants: {
      orientation: "vertical"
    }
  }
);
function Field({
  className,
  orientation = "vertical",
  ...props
}) {
  return /* @__PURE__ */ jsx15(
    "div",
    {
      role: "group",
      "data-mv-ui": "",
      "data-slot": "field",
      "data-orientation": orientation,
      className: cn(fieldVariants({ orientation }), className),
      ...props
    }
  );
}
function FieldContent({ className, ...props }) {
  return /* @__PURE__ */ jsx15(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "field-content",
      className: cn(
        "group/field-content flex flex-1 flex-col gap-1.5 leading-snug",
        className
      ),
      ...props
    }
  );
}
function FieldLabel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx15(
    Label,
    {
      "data-mv-ui": "",
      "data-slot": "field-label",
      className: cn(
        "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50",
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border [&>*]:data-[slot=field]:p-4",
        "has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5 dark:has-data-[state=checked]:bg-primary/10",
        className
      ),
      ...props
    }
  );
}
function FieldTitle({ className, ...props }) {
  return /* @__PURE__ */ jsx15(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "field-label",
      className: cn(
        "flex w-fit items-center gap-2 text-sm leading-snug font-medium group-data-[disabled=true]/field:opacity-50",
        className
      ),
      ...props
    }
  );
}
function FieldDescription({ className, ...props }) {
  return /* @__PURE__ */ jsx15(
    "p",
    {
      "data-mv-ui": "",
      "data-slot": "field-description",
      className: cn(
        "text-sm leading-normal font-normal text-muted-foreground group-has-[[data-orientation=horizontal]]/field:text-balance",
        "last:mt-0 nth-last-2:-mt-1 [[data-variant=legend]+&]:-mt-1.5",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className
      ),
      ...props
    }
  );
}
function FieldSeparator({
  children,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs7(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "field-separator",
      "data-content": !!children,
      className: cn(
        "relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx15(Separator, { className: "absolute inset-0 top-1/2" }),
        children && /* @__PURE__ */ jsx15(
          "span",
          {
            className: "relative mx-auto block w-fit bg-background px-2 text-muted-foreground",
            "data-mv-ui": "",
            "data-slot": "field-separator-content",
            children
          }
        )
      ]
    }
  );
}
function FieldError({
  className,
  children,
  errors,
  ...props
}) {
  const content = useMemo(() => {
    if (children) {
      return children;
    }
    if (!errors?.length) {
      return null;
    }
    const uniqueErrors = [
      ...new Map(errors.map((error) => [error?.message, error])).values()
    ];
    if (uniqueErrors?.length == 1) {
      return uniqueErrors[0]?.message;
    }
    return /* @__PURE__ */ jsx15("ul", { className: "ml-4 flex list-disc flex-col gap-1", children: uniqueErrors.map(
      (error, index) => error?.message && /* @__PURE__ */ jsx15("li", { children: error.message }, index)
    ) });
  }, [children, errors]);
  if (!content) {
    return null;
  }
  return /* @__PURE__ */ jsx15(
    "div",
    {
      role: "alert",
      "data-mv-ui": "",
      "data-slot": "field-error",
      className: cn("text-sm font-normal text-destructive", className),
      ...props,
      children: content
    }
  );
}

// src/ui/input-otp.tsx
import * as React from "react";
import { OTPInput, OTPInputContext } from "input-otp";
import { MinusIcon as MinusIcon2 } from "lucide-react";
import { jsx as jsx16, jsxs as jsxs8 } from "react/jsx-runtime";
function InputOTP({
  className,
  containerClassName,
  ...props
}) {
  return /* @__PURE__ */ jsx16(
    OTPInput,
    {
      "data-mv-ui": "",
      "data-slot": "input-otp",
      containerClassName: cn(
        "flex items-center gap-2 has-disabled:opacity-50",
        containerClassName
      ),
      className: cn("disabled:cursor-not-allowed", className),
      ...props
    }
  );
}
function InputOTPGroup({ className, ...props }) {
  return /* @__PURE__ */ jsx16(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "input-otp-group",
      className: cn("flex items-center", className),
      ...props
    }
  );
}
function InputOTPSlot({
  index,
  className,
  ...props
}) {
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};
  return /* @__PURE__ */ jsxs8(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "input-otp-slot",
      "data-active": isActive,
      className: cn(
        "relative flex h-9 w-9 items-center justify-center border-y border-r border-input text-sm shadow-xs transition-all outline-none first:rounded-l-md first:border-l last:rounded-r-md aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-[3px] data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:ring-destructive/20 dark:bg-input/30 dark:data-[active=true]:aria-invalid:ring-destructive/40",
        className
      ),
      ...props,
      children: [
        char,
        hasFakeCaret && /* @__PURE__ */ jsx16("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsx16("div", { className: "h-4 w-px animate-caret-blink bg-foreground duration-1000" }) })
      ]
    }
  );
}
function InputOTPSeparator({ ...props }) {
  return /* @__PURE__ */ jsx16(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "input-otp-separator",
      role: "separator",
      ...props,
      children: /* @__PURE__ */ jsx16(MinusIcon2, {})
    }
  );
}

// src/ui/input.tsx
import { jsx as jsx17 } from "react/jsx-runtime";
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsx17(
    "input",
    {
      type,
      "data-mv-ui": "",
      "data-slot": "input",
      className: cn(
        "h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        className
      ),
      ...props
    }
  );
}

// src/ui/popover.tsx
import { Popover as PopoverPrimitive } from "radix-ui";
import { jsx as jsx18 } from "react/jsx-runtime";
function Popover({
  ...props
}) {
  return /* @__PURE__ */ jsx18(PopoverPrimitive.Root, { "data-mv-ui": "", "data-slot": "popover", ...props });
}
function PopoverTrigger({
  ...props
}) {
  return /* @__PURE__ */ jsx18(
    PopoverPrimitive.Trigger,
    {
      "data-mv-ui": "",
      "data-slot": "popover-trigger",
      ...props
    }
  );
}
function PopoverContent({
  className,
  align = "center",
  sideOffset = 4,
  ...props
}) {
  return /* @__PURE__ */ jsx18(PopoverPrimitive.Portal, { children: /* @__PURE__ */ jsx18(
    PopoverPrimitive.Content,
    {
      "data-mv-ui": "",
      "data-slot": "popover-content",
      align,
      sideOffset,
      className: cn(
        "z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-hidden data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        className
      ),
      ...props
    }
  ) });
}
function PopoverAnchor({
  ...props
}) {
  return /* @__PURE__ */ jsx18(
    PopoverPrimitive.Anchor,
    {
      "data-mv-ui": "",
      "data-slot": "popover-anchor",
      ...props
    }
  );
}
function PopoverHeader({ className, ...props }) {
  return /* @__PURE__ */ jsx18(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "popover-header",
      className: cn("flex flex-col gap-1 text-sm", className),
      ...props
    }
  );
}
function PopoverTitle({ className, ...props }) {
  return /* @__PURE__ */ jsx18(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "popover-title",
      className: cn("font-medium", className),
      ...props
    }
  );
}
function PopoverDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx18(
    "p",
    {
      "data-mv-ui": "",
      "data-slot": "popover-description",
      className: cn("text-muted-foreground", className),
      ...props
    }
  );
}

// src/ui/progress.tsx
import { Progress as ProgressPrimitive } from "radix-ui";
import { jsx as jsx19 } from "react/jsx-runtime";
function Progress({
  className,
  value,
  max = 100,
  ...props
}) {
  return /* @__PURE__ */ jsx19(
    ProgressPrimitive.Root,
    {
      "data-mv-ui": "",
      "data-slot": "progress",
      value,
      max,
      className: cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-primary/20",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsx19(
        ProgressPrimitive.Indicator,
        {
          "data-mv-ui": "",
          "data-slot": "progress-indicator",
          className: "h-full w-full flex-1 bg-primary transition-all",
          style: {
            transform: `translateX(-${100 - 100 * (value || 0) / max}%)`
          }
        }
      )
    }
  );
}

// src/ui/radio-group.tsx
import { CircleIcon as CircleIcon2 } from "lucide-react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { jsx as jsx20 } from "react/jsx-runtime";
function RadioGroup({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx20(
    RadioGroupPrimitive.Root,
    {
      "data-mv-ui": "",
      "data-slot": "radio-group",
      className: cn("grid gap-3", className),
      ...props
    }
  );
}
function RadioGroupItem({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx20(
    RadioGroupPrimitive.Item,
    {
      "data-mv-ui": "",
      "data-slot": "radio-group-item",
      className: cn(
        "aspect-square size-4 shrink-0 rounded-full border border-input text-primary shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:ring-destructive/40",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsx20(
        RadioGroupPrimitive.Indicator,
        {
          "data-mv-ui": "",
          "data-slot": "radio-group-indicator",
          className: "relative flex items-center justify-center",
          children: /* @__PURE__ */ jsx20(CircleIcon2, { className: "absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 fill-primary" })
        }
      )
    }
  );
}

// src/ui/scroll-area.tsx
import { ScrollArea as ScrollAreaPrimitive } from "radix-ui";
import { jsx as jsx21, jsxs as jsxs9 } from "react/jsx-runtime";
function ScrollArea({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs9(
    ScrollAreaPrimitive.Root,
    {
      "data-mv-ui": "",
      "data-slot": "scroll-area",
      className: cn("relative", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx21(
          ScrollAreaPrimitive.Viewport,
          {
            "data-mv-ui": "",
            "data-slot": "scroll-area-viewport",
            className: "size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1",
            children
          }
        ),
        /* @__PURE__ */ jsx21(ScrollBar, {}),
        /* @__PURE__ */ jsx21(ScrollAreaPrimitive.Corner, {})
      ]
    }
  );
}
function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}) {
  return /* @__PURE__ */ jsx21(
    ScrollAreaPrimitive.ScrollAreaScrollbar,
    {
      "data-mv-ui": "",
      "data-slot": "scroll-area-scrollbar",
      orientation,
      className: cn(
        "flex touch-none p-px transition-colors select-none",
        orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent",
        orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsx21(
        ScrollAreaPrimitive.ScrollAreaThumb,
        {
          "data-mv-ui": "",
          "data-slot": "scroll-area-thumb",
          className: "relative flex-1 rounded-full bg-border"
        }
      )
    }
  );
}

// src/ui/select.tsx
import { CheckIcon as CheckIcon3, ChevronDownIcon as ChevronDownIcon2, ChevronUpIcon } from "lucide-react";
import { Select as SelectPrimitive } from "radix-ui";
import { jsx as jsx22, jsxs as jsxs10 } from "react/jsx-runtime";
function Select({
  ...props
}) {
  return /* @__PURE__ */ jsx22(SelectPrimitive.Root, { "data-mv-ui": "", "data-slot": "select", ...props });
}
function SelectGroup({
  ...props
}) {
  return /* @__PURE__ */ jsx22(SelectPrimitive.Group, { "data-mv-ui": "", "data-slot": "select-group", ...props });
}
function SelectValue({
  ...props
}) {
  return /* @__PURE__ */ jsx22(SelectPrimitive.Value, { "data-mv-ui": "", "data-slot": "select-value", ...props });
}
function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs10(
    SelectPrimitive.Trigger,
    {
      "data-mv-ui": "",
      "data-slot": "select-trigger",
      "data-size": size,
      className: cn(
        "flex w-fit items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[placeholder]:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsx22(SelectPrimitive.Icon, { asChild: true, children: /* @__PURE__ */ jsx22(ChevronDownIcon2, { className: "size-4 opacity-50" }) })
      ]
    }
  );
}
function SelectContent({
  className,
  children,
  position = "item-aligned",
  align = "center",
  ...props
}) {
  return /* @__PURE__ */ jsx22(SelectPrimitive.Portal, { children: /* @__PURE__ */ jsxs10(
    SelectPrimitive.Content,
    {
      "data-mv-ui": "",
      "data-slot": "select-content",
      className: cn(
        "relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        className
      ),
      position,
      align,
      ...props,
      children: [
        /* @__PURE__ */ jsx22(SelectScrollUpButton, {}),
        /* @__PURE__ */ jsx22(
          SelectPrimitive.Viewport,
          {
            className: cn(
              "p-1",
              position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"
            ),
            children
          }
        ),
        /* @__PURE__ */ jsx22(SelectScrollDownButton, {})
      ]
    }
  ) });
}
function SelectLabel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx22(
    SelectPrimitive.Label,
    {
      "data-mv-ui": "",
      "data-slot": "select-label",
      className: cn("px-2 py-1.5 text-xs text-muted-foreground", className),
      ...props
    }
  );
}
function SelectItem({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs10(
    SelectPrimitive.Item,
    {
      "data-mv-ui": "",
      "data-slot": "select-item",
      className: cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx22(
          "span",
          {
            "data-mv-ui": "",
            "data-slot": "select-item-indicator",
            className: "absolute right-2 flex size-3.5 items-center justify-center",
            children: /* @__PURE__ */ jsx22(SelectPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx22(CheckIcon3, { className: "size-4" }) })
          }
        ),
        /* @__PURE__ */ jsx22(SelectPrimitive.ItemText, { children })
      ]
    }
  );
}
function SelectSeparator({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx22(
    SelectPrimitive.Separator,
    {
      "data-mv-ui": "",
      "data-slot": "select-separator",
      className: cn("pointer-events-none -mx-1 my-1 h-px bg-border", className),
      ...props
    }
  );
}
function SelectScrollUpButton({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx22(
    SelectPrimitive.ScrollUpButton,
    {
      "data-mv-ui": "",
      "data-slot": "select-scroll-up-button",
      className: cn(
        "flex cursor-default items-center justify-center py-1",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsx22(ChevronUpIcon, { className: "size-4" })
    }
  );
}
function SelectScrollDownButton({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx22(
    SelectPrimitive.ScrollDownButton,
    {
      "data-mv-ui": "",
      "data-slot": "select-scroll-down-button",
      className: cn(
        "flex cursor-default items-center justify-center py-1",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsx22(ChevronDownIcon2, { className: "size-4" })
    }
  );
}

// src/ui/sheet.tsx
import { XIcon as XIcon2 } from "lucide-react";
import { Dialog as SheetPrimitive } from "radix-ui";
import { jsx as jsx23, jsxs as jsxs11 } from "react/jsx-runtime";
function Sheet({ ...props }) {
  return /* @__PURE__ */ jsx23(SheetPrimitive.Root, { "data-mv-ui": "", "data-slot": "sheet", ...props });
}
function SheetTrigger({
  ...props
}) {
  return /* @__PURE__ */ jsx23(
    SheetPrimitive.Trigger,
    {
      "data-mv-ui": "",
      "data-slot": "sheet-trigger",
      ...props
    }
  );
}
function SheetClose({
  ...props
}) {
  return /* @__PURE__ */ jsx23(SheetPrimitive.Close, { "data-mv-ui": "", "data-slot": "sheet-close", ...props });
}
function SheetPortal({
  ...props
}) {
  return /* @__PURE__ */ jsx23(SheetPrimitive.Portal, { "data-mv-ui": "", "data-slot": "sheet-portal", ...props });
}
function SheetOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx23(
    SheetPrimitive.Overlay,
    {
      "data-mv-ui": "",
      "data-slot": "sheet-overlay",
      className: cn(
        "fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0",
        className
      ),
      ...props
    }
  );
}
function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}) {
  return /* @__PURE__ */ jsxs11(SheetPortal, { children: [
    /* @__PURE__ */ jsx23(SheetOverlay, {}),
    /* @__PURE__ */ jsxs11(
      SheetPrimitive.Content,
      {
        "data-mv-ui": "",
        "data-slot": "sheet-content",
        className: cn(
          "fixed z-50 flex flex-col gap-4 bg-background shadow-lg transition ease-in-out data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:animate-in data-[state=open]:duration-500",
          side === "right" && "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm",
          side === "left" && "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
          side === "top" && "inset-x-0 top-0 h-auto border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
          side === "bottom" && "inset-x-0 bottom-0 h-auto border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
          className
        ),
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxs11(SheetPrimitive.Close, { className: "absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-secondary", children: [
            /* @__PURE__ */ jsx23(XIcon2, { className: "size-4" }),
            /* @__PURE__ */ jsx23("span", { className: "sr-only", children: "Close" })
          ] })
        ]
      }
    )
  ] });
}
function SheetHeader({ className, ...props }) {
  return /* @__PURE__ */ jsx23(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "sheet-header",
      className: cn("flex flex-col gap-1.5 p-4", className),
      ...props
    }
  );
}
function SheetFooter({ className, ...props }) {
  return /* @__PURE__ */ jsx23(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "sheet-footer",
      className: cn("mt-auto flex flex-col gap-2 p-4", className),
      ...props
    }
  );
}
function SheetTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx23(
    SheetPrimitive.Title,
    {
      "data-mv-ui": "",
      "data-slot": "sheet-title",
      className: cn("font-semibold text-foreground", className),
      ...props
    }
  );
}
function SheetDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx23(
    SheetPrimitive.Description,
    {
      "data-mv-ui": "",
      "data-slot": "sheet-description",
      className: cn("text-sm text-muted-foreground", className),
      ...props
    }
  );
}

// src/ui/skeleton.tsx
import { jsx as jsx24 } from "react/jsx-runtime";
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsx24(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "skeleton",
      className: cn("animate-pulse rounded-md bg-accent", className),
      ...props
    }
  );
}

// src/ui/slider.tsx
import * as React2 from "react";
import { Slider as SliderPrimitive } from "radix-ui";
import { jsx as jsx25, jsxs as jsxs12 } from "react/jsx-runtime";
function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}) {
  const _values = React2.useMemo(
    () => Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min, max],
    [value, defaultValue, min, max]
  );
  return /* @__PURE__ */ jsxs12(
    SliderPrimitive.Root,
    {
      "data-mv-ui": "",
      "data-slot": "slider",
      defaultValue,
      value,
      min,
      max,
      className: cn(
        "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx25(
          SliderPrimitive.Track,
          {
            "data-mv-ui": "",
            "data-slot": "slider-track",
            className: cn(
              "relative grow overflow-hidden rounded-full bg-muted data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
            ),
            children: /* @__PURE__ */ jsx25(
              SliderPrimitive.Range,
              {
                "data-mv-ui": "",
                "data-slot": "slider-range",
                className: cn(
                  "absolute bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
                )
              }
            )
          }
        ),
        Array.from({ length: _values.length }, (_, index) => /* @__PURE__ */ jsx25(
          SliderPrimitive.Thumb,
          {
            "data-mv-ui": "",
            "data-slot": "slider-thumb",
            className: "block size-4 shrink-0 rounded-full border border-primary bg-white shadow-sm ring-ring/50 transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
          },
          index
        ))
      ]
    }
  );
}

// src/ui/switch.tsx
import { Switch as SwitchPrimitive } from "radix-ui";
import { jsx as jsx26 } from "react/jsx-runtime";
function Switch({
  className,
  size = "default",
  ...props
}) {
  return /* @__PURE__ */ jsx26(
    SwitchPrimitive.Root,
    {
      "data-mv-ui": "",
      "data-slot": "switch",
      "data-size": size,
      className: cn(
        "peer group/switch inline-flex shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-[1.15rem] data-[size=default]:w-8 data-[size=sm]:h-3.5 data-[size=sm]:w-6 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input dark:data-[state=unchecked]:bg-input/80",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsx26(
        SwitchPrimitive.Thumb,
        {
          "data-mv-ui": "",
          "data-slot": "switch-thumb",
          className: cn(
            "pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0 dark:data-[state=checked]:bg-primary-foreground dark:data-[state=unchecked]:bg-foreground"
          )
        }
      )
    }
  );
}

// src/ui/table.tsx
import { jsx as jsx27 } from "react/jsx-runtime";
function Table({ className, ...props }) {
  return /* @__PURE__ */ jsx27(
    "div",
    {
      "data-mv-ui": "",
      "data-slot": "table-container",
      className: "relative w-full overflow-x-auto",
      children: /* @__PURE__ */ jsx27(
        "table",
        {
          "data-mv-ui": "",
          "data-slot": "table",
          className: cn("w-full caption-bottom text-sm", className),
          ...props
        }
      )
    }
  );
}
function TableHeader({ className, ...props }) {
  return /* @__PURE__ */ jsx27(
    "thead",
    {
      "data-mv-ui": "",
      "data-slot": "table-header",
      className: cn("[&_tr]:border-b", className),
      ...props
    }
  );
}
function TableBody({ className, ...props }) {
  return /* @__PURE__ */ jsx27(
    "tbody",
    {
      "data-mv-ui": "",
      "data-slot": "table-body",
      className: cn("[&_tr:last-child]:border-0", className),
      ...props
    }
  );
}
function TableFooter({ className, ...props }) {
  return /* @__PURE__ */ jsx27(
    "tfoot",
    {
      "data-mv-ui": "",
      "data-slot": "table-footer",
      className: cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className
      ),
      ...props
    }
  );
}
function TableRow({ className, ...props }) {
  return /* @__PURE__ */ jsx27(
    "tr",
    {
      "data-mv-ui": "",
      "data-slot": "table-row",
      className: cn(
        "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        className
      ),
      ...props
    }
  );
}
function TableHead({ className, ...props }) {
  return /* @__PURE__ */ jsx27(
    "th",
    {
      "data-mv-ui": "",
      "data-slot": "table-head",
      className: cn(
        "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function TableCell({ className, ...props }) {
  return /* @__PURE__ */ jsx27(
    "td",
    {
      "data-mv-ui": "",
      "data-slot": "table-cell",
      className: cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function TableCaption({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx27(
    "caption",
    {
      "data-mv-ui": "",
      "data-slot": "table-caption",
      className: cn("mt-4 text-sm text-muted-foreground", className),
      ...props
    }
  );
}

// src/ui/tabs.tsx
import { cva as cva5 } from "class-variance-authority";
import { Tabs as TabsPrimitive } from "radix-ui";
import { jsx as jsx28 } from "react/jsx-runtime";
function Tabs({
  className,
  orientation = "horizontal",
  ...props
}) {
  return /* @__PURE__ */ jsx28(
    TabsPrimitive.Root,
    {
      "data-mv-ui": "",
      "data-slot": "tabs",
      "data-orientation": orientation,
      orientation,
      className: cn(
        "group/tabs flex gap-2 data-[orientation=horizontal]:flex-col",
        className
      ),
      ...props
    }
  );
}
var tabsListVariants = cva5(
  "group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-[orientation=horizontal]/tabs:h-9 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-muted",
        line: "gap-1 bg-transparent"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function TabsList({
  className,
  variant = "default",
  ...props
}) {
  return /* @__PURE__ */ jsx28(
    TabsPrimitive.List,
    {
      "data-mv-ui": "",
      "data-slot": "tabs-list",
      "data-variant": variant,
      className: cn(tabsListVariants({ variant }), className),
      ...props
    }
  );
}
function TabsTrigger({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx28(
    TabsPrimitive.Trigger,
    {
      "data-mv-ui": "",
      "data-slot": "tabs-trigger",
      className: cn(
        "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 group-data-[variant=default]/tabs-list:data-[state=active]:shadow-sm group-data-[variant=line]/tabs-list:data-[state=active]:shadow-none dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent dark:group-data-[variant=line]/tabs-list:data-[state=active]:border-transparent dark:group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent",
        "data-[state=active]:bg-background data-[state=active]:text-foreground dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 dark:data-[state=active]:text-foreground",
        "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-[state=active]:after:opacity-100",
        className
      ),
      ...props
    }
  );
}
function TabsContent({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx28(
    TabsPrimitive.Content,
    {
      "data-mv-ui": "",
      "data-slot": "tabs-content",
      className: cn("flex-1 outline-none", className),
      ...props
    }
  );
}

// src/ui/textarea.tsx
import { jsx as jsx29 } from "react/jsx-runtime";
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsx29(
    "textarea",
    {
      "data-mv-ui": "",
      "data-slot": "textarea",
      className: cn(
        "flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40",
        className
      ),
      ...props
    }
  );
}

// src/ui/tooltip.tsx
import { Tooltip as TooltipPrimitive } from "radix-ui";
import { jsx as jsx30, jsxs as jsxs13 } from "react/jsx-runtime";
function TooltipProvider({
  delayDuration = 0,
  ...props
}) {
  return /* @__PURE__ */ jsx30(
    TooltipPrimitive.Provider,
    {
      "data-mv-ui": "",
      "data-slot": "tooltip-provider",
      delayDuration,
      ...props
    }
  );
}
function Tooltip({
  ...props
}) {
  return /* @__PURE__ */ jsx30(TooltipPrimitive.Root, { "data-mv-ui": "", "data-slot": "tooltip", ...props });
}
function TooltipTrigger({
  ...props
}) {
  return /* @__PURE__ */ jsx30(
    TooltipPrimitive.Trigger,
    {
      "data-mv-ui": "",
      "data-slot": "tooltip-trigger",
      ...props
    }
  );
}
function TooltipContent({
  className,
  sideOffset = 0,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsx30(TooltipPrimitive.Portal, { children: /* @__PURE__ */ jsxs13(
    TooltipPrimitive.Content,
    {
      "data-mv-ui": "",
      "data-slot": "tooltip-content",
      sideOffset,
      className: cn(
        "z-50 w-fit origin-(--radix-tooltip-content-transform-origin) animate-in rounded-md bg-foreground px-3 py-1.5 text-xs text-balance text-background fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsx30(TooltipPrimitive.Arrow, { className: "z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground" })
      ]
    }
  ) });
}

// src/controls.tsx
import * as React3 from "react";
import {
  Check,
  ChevronDown,
  ChevronsUpDown,
  Minus,
  Plus,
  Search,
  X
} from "lucide-react";
import { jsx as jsx31, jsxs as jsxs14 } from "react/jsx-runtime";
function SelectField({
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
  id
}) {
  return /* @__PURE__ */ jsxs14(Select, { value, onValueChange, disabled, children: [
    /* @__PURE__ */ jsxs14(
      SelectTrigger,
      {
        id,
        "aria-label": label,
        "aria-invalid": invalid,
        "data-height": size,
        children: [
          icon,
          prepend && /* @__PURE__ */ jsxs14("span", { className: "mv-muted", children: [
            label,
            ":"
          ] }),
          /* @__PURE__ */ jsx31(SelectValue, { placeholder })
        ]
      }
    ),
    /* @__PURE__ */ jsx31(SelectContent, { children: options.map((o) => /* @__PURE__ */ jsxs14(SelectItem, { value: o.value, disabled: o.disabled, children: [
      o.icon,
      o.label
    ] }, o.value)) })
  ] });
}
function Combobox({
  label,
  options,
  value,
  onValueChange,
  disabled,
  invalid,
  size = 32,
  icon,
  placeholder = "Select\u2026",
  prepend,
  id
}) {
  const [open, setOpen] = React3.useState(false);
  const listId = React3.useId();
  return /* @__PURE__ */ jsxs14(Popover, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsx31(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ jsxs14(
      Button,
      {
        id,
        type: "button",
        role: "combobox",
        "aria-label": label,
        "aria-controls": listId,
        "aria-expanded": open,
        "aria-invalid": invalid,
        disabled,
        variant: "outline",
        size,
        className: "mv-combo",
        children: [
          icon,
          prepend && /* @__PURE__ */ jsxs14("span", { className: "mv-muted", children: [
            label,
            ":"
          ] }),
          options.find((o) => o.value === value)?.label ?? placeholder,
          /* @__PURE__ */ jsx31(ChevronsUpDown, { size: 14 })
        ]
      }
    ) }),
    /* @__PURE__ */ jsx31(PopoverContent, { className: "p-0", children: /* @__PURE__ */ jsxs14(Command, { children: [
      /* @__PURE__ */ jsx31(CommandInput, { "aria-label": label, placeholder: "Search\u2026" }),
      /* @__PURE__ */ jsxs14(CommandList, { id: listId, children: [
        /* @__PURE__ */ jsx31(CommandEmpty, { children: "No matches" }),
        /* @__PURE__ */ jsx31(CommandGroup, { children: options.map((o) => /* @__PURE__ */ jsxs14(
          CommandItem,
          {
            value: o.value,
            keywords: [o.label],
            disabled: o.disabled,
            onSelect: () => {
              onValueChange(o.value);
              setOpen(false);
            },
            children: [
              o.icon,
              o.label,
              o.value === value && /* @__PURE__ */ jsx31(Check, { size: 14 })
            ]
          },
          o.value
        )) })
      ] })
    ] }) })
  ] });
}
function FieldWrapper({
  label,
  hint,
  error,
  children
}) {
  const id = React3.useId(), note = error || hint;
  return /* @__PURE__ */ jsxs14("div", { className: "mv-field", children: [
    /* @__PURE__ */ jsx31(Label, { htmlFor: id, children: label }),
    children({
      id,
      "aria-invalid": !!error,
      "aria-describedby": note ? id + "-note" : void 0
    }),
    note && /* @__PURE__ */ jsx31("small", { "aria-live": "polite", id: id + "-note", className: error ? "mv-error" : "mv-muted", children: note })
  ] });
}
function TextInput({
  size = 32,
  icon,
  prepend,
  ...props
}) {
  return /* @__PURE__ */ jsxs14("div", { className: "mv-input-shell", "data-disabled": props.disabled || void 0, children: [
    icon,
    prepend && /* @__PURE__ */ jsx31("span", { className: "mv-muted", children: prepend }),
    /* @__PURE__ */ jsx31(Input, { ...props, "data-height": size })
  ] });
}
function SearchInput({
  value,
  onValueChange,
  label = "Search",
  size = 32,
  ...props
}) {
  const ref = React3.useRef(null);
  return /* @__PURE__ */ jsxs14("div", { className: "mv-search", "data-disabled": props.disabled || void 0, children: [
    /* @__PURE__ */ jsx31(Search, { size: 14, "aria-hidden": true }),
    /* @__PURE__ */ jsx31(
      Input,
      {
        ...props,
        ref,
        "data-height": size,
        type: "search",
        "aria-label": label,
        placeholder: props.placeholder ?? label,
        value,
        onChange: (e) => onValueChange(e.target.value)
      }
    ),
    value && /* @__PURE__ */ jsx31(
      Button,
      {
        size: 24,
        variant: "ghost",
        disabled: props.disabled || props.readOnly,
        "aria-label": "Clear search",
        onClick: () => {
          onValueChange("");
          ref.current?.focus();
        },
        children: /* @__PURE__ */ jsx31(X, { size: 12 })
      }
    )
  ] });
}
function NumberInput({
  value,
  onValueChange,
  min,
  max,
  step = 1,
  label,
  size = 32,
  ...props
}) {
  const input = React3.useRef(null);
  function change(direction) {
    const el = input.current;
    if (!el) return;
    if (direction > 0) el.stepUp();
    else el.stepDown();
    onValueChange(el.value === "" ? "" : el.valueAsNumber);
  }
  return /* @__PURE__ */ jsxs14("div", { className: "mv-stepper", children: [
    /* @__PURE__ */ jsx31(
      Button,
      {
        size,
        variant: "secondary",
        "aria-label": "Decrease " + label,
        disabled: props.disabled || props.readOnly || value !== "" && min !== void 0 && value <= min,
        onClick: () => change(-1),
        children: /* @__PURE__ */ jsx31(Minus, {})
      }
    ),
    /* @__PURE__ */ jsx31(
      Input,
      {
        ...props,
        "data-height": size,
        type: "number",
        ref: input,
        "aria-label": label,
        min,
        max,
        step,
        value,
        onChange: (e) => onValueChange(e.target.value === "" ? "" : e.target.valueAsNumber)
      }
    ),
    /* @__PURE__ */ jsx31(
      Button,
      {
        size,
        variant: "secondary",
        "aria-label": "Increase " + label,
        disabled: props.disabled || props.readOnly || value !== "" && max !== void 0 && value >= max,
        onClick: () => change(1),
        children: /* @__PURE__ */ jsx31(Plus, {})
      }
    )
  ] });
}
function CodeInput({
  label = "Verification code",
  length = 6,
  ...props
}) {
  return /* @__PURE__ */ jsx31(
    InputOTP,
    {
      maxLength: length,
      pattern: "[0-9]*",
      inputMode: "numeric",
      autoComplete: "one-time-code",
      "aria-label": label,
      ...props,
      children: /* @__PURE__ */ jsx31(InputOTPGroup, { children: Array.from({ length }, (_, i) => /* @__PURE__ */ jsx31(InputOTPSlot, { index: i }, i)) })
    }
  );
}
function SplitButton({
  primary,
  items,
  variant = "primary",
  size = 32,
  menuLabel = "More actions"
}) {
  return /* @__PURE__ */ jsxs14("div", { className: "mv-split", children: [
    /* @__PURE__ */ jsx31(
      Button,
      {
        size,
        variant,
        disabled: primary.disabled,
        onClick: primary.run,
        children: primary.label
      }
    ),
    /* @__PURE__ */ jsxs14(DropdownMenu, { children: [
      /* @__PURE__ */ jsx31(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsx31(
        Button,
        {
          size,
          variant,
          disabled: !items.some((i) => !i.disabled),
          "aria-label": menuLabel,
          children: /* @__PURE__ */ jsx31(ChevronDown, { size: 10 })
        }
      ) }),
      /* @__PURE__ */ jsx31(DropdownMenuContent, { align: "end", children: items.map((i) => /* @__PURE__ */ jsx31(
        DropdownMenuItem,
        {
          disabled: i.disabled,
          onSelect: i.run,
          children: i.label
        },
        i.label
      )) })
    ] })
  ] });
}
function SegmentedTabs({
  value,
  onValueChange,
  options,
  label,
  size = 32,
  shape = "pill",
  panels
}) {
  return /* @__PURE__ */ jsxs14(Tabs, { value, onValueChange, children: [
    /* @__PURE__ */ jsx31(
      TabsList,
      {
        "aria-label": label,
        "data-height": size,
        className: cn("mv-segments", shape === "pill" && "mv-pill"),
        children: options.map((o) => /* @__PURE__ */ jsxs14(TabsTrigger, { value: o.value, disabled: o.disabled, children: [
          o.icon,
          o.label
        ] }, o.value))
      }
    ),
    panels && options.map((o) => /* @__PURE__ */ jsx31(TabsContent, { value: o.value, children: panels[o.value] }, o.value))
  ] });
}
function Form({
  children,
  onSubmit,
  ...props
}) {
  return /* @__PURE__ */ jsx31(
    "form",
    {
      ...props,
      className: cn("mv-form", props.className),
      onSubmit: (e) => {
        e.preventDefault();
        onSubmit(new FormData(e.currentTarget), e);
      },
      children
    }
  );
}

// src/presentation.tsx
import * as React4 from "react";
import {
  Check as Check2,
  ChevronUp,
  ChevronDown as ChevronDown2,
  ChevronRight as ChevronRight2,
  CircleAlert,
  CircleCheck,
  Copy,
  Info,
  LoaderCircle,
  TriangleAlert
} from "lucide-react";
import { Fragment as Fragment2, jsx as jsx32, jsxs as jsxs15 } from "react/jsx-runtime";
function StatusBadge({
  tone = "neutral",
  children,
  presentation = "label",
  icon
}) {
  const Icon = {
    success: CircleCheck,
    info: Info,
    warning: TriangleAlert,
    destructive: CircleAlert,
    neutral: Info
  }[tone];
  return /* @__PURE__ */ jsxs15(
    Badge,
    {
      variant: "secondary",
      className: "mv-status",
      "data-tone": tone,
      "data-presentation": presentation,
      children: [
        presentation === "dot" ? /* @__PURE__ */ jsx32("i", { "aria-hidden": true }) : presentation === "icon" ? icon ?? /* @__PURE__ */ jsx32(Icon, { "aria-hidden": true }) : null,
        children
      ]
    }
  );
}
function InfoTip({
  label,
  children
}) {
  return /* @__PURE__ */ jsx32(TooltipProvider, { delayDuration: 180, children: /* @__PURE__ */ jsxs15(Tooltip, { children: [
    /* @__PURE__ */ jsx32(TooltipTrigger, { asChild: true, children: /* @__PURE__ */ jsx32("button", { type: "button", className: "mv-info", "aria-label": label, children: /* @__PURE__ */ jsx32("span", { "aria-hidden": true }) }) }),
    /* @__PURE__ */ jsx32(TooltipContent, { children })
  ] }) });
}
function BasisChip({ children }) {
  return /* @__PURE__ */ jsxs15(Badge, { variant: "secondary", children: [
    /* @__PURE__ */ jsx32(Info, { size: 12, "aria-hidden": true }),
    children
  ] });
}
function SourceChips({ sources }) {
  return /* @__PURE__ */ jsx32("span", { className: "mv-row", children: sources.map((s) => /* @__PURE__ */ jsx32(Badge, { variant: "secondary", children: s }, s)) });
}
function ProvenanceChip({
  source
}) {
  return /* @__PURE__ */ jsx32(Badge, { variant: "secondary", children: source });
}
function AvatarLogo({
  src,
  name,
  fallback
}) {
  return /* @__PURE__ */ jsxs15(Avatar, { "aria-label": name, children: [
    /* @__PURE__ */ jsx32(AvatarImage, { src, alt: name }),
    /* @__PURE__ */ jsx32(AvatarFallback, { children: fallback ?? name.slice(0, 2).toUpperCase() })
  ] });
}
function AlertBanner({
  tone = "neutral",
  title,
  children,
  action
}) {
  const Icon = {
    success: CircleCheck,
    info: Info,
    warning: TriangleAlert,
    destructive: CircleAlert,
    neutral: Info
  }[tone];
  return /* @__PURE__ */ jsxs15(
    Alert,
    {
      className: "mv-alert",
      "data-tone": tone,
      role: tone === "destructive" ? "alert" : "status",
      children: [
        /* @__PURE__ */ jsx32(Icon, { "aria-hidden": true }),
        title && /* @__PURE__ */ jsx32(AlertTitle, { children: title }),
        /* @__PURE__ */ jsxs15(AlertDescription, { children: [
          children,
          action
        ] })
      ]
    }
  );
}
function Spinner({ label = "Loading" }) {
  return /* @__PURE__ */ jsxs15("span", { role: "status", className: "mv-spinner", children: [
    /* @__PURE__ */ jsx32(LoaderCircle, { "aria-hidden": true }),
    /* @__PURE__ */ jsx32("span", { className: "sr-only", children: label })
  ] });
}
function CopyButton({
  value,
  label = "Copy",
  onError
}) {
  const [status, setStatus] = React4.useState("");
  const timer = React4.useRef(
    void 0
  );
  React4.useEffect(() => () => clearTimeout(timer.current), []);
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
  return /* @__PURE__ */ jsxs15(Fragment2, { children: [
    /* @__PURE__ */ jsx32(
      Button,
      {
        size: 24,
        variant: "ghost",
        "aria-label": label,
        title: label,
        onClick: copy,
        children: status === "Copied" ? /* @__PURE__ */ jsx32(Check2, {}) : /* @__PURE__ */ jsx32(Copy, {})
      }
    ),
    /* @__PURE__ */ jsx32("span", { role: "status", className: "sr-only", children: status })
  ] });
}
function Disclosure({
  label,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs15(Collapsible, { ...props, children: [
    /* @__PURE__ */ jsxs15(CollapsibleTrigger, { className: "mv-disclosure", children: [
      label,
      /* @__PURE__ */ jsx32(ChevronRight2, { size: 14 })
    ] }),
    /* @__PURE__ */ jsx32(CollapsibleContent, { children })
  ] });
}
function Breadcrumbs({
  items
}) {
  return /* @__PURE__ */ jsx32(Breadcrumb, { children: /* @__PURE__ */ jsx32(BreadcrumbList, { children: items.map((item, i) => /* @__PURE__ */ jsxs15(React4.Fragment, { children: [
    i > 0 && /* @__PURE__ */ jsx32(BreadcrumbSeparator, {}),
    /* @__PURE__ */ jsx32(BreadcrumbItem, { children: i === items.length - 1 || !item.href ? /* @__PURE__ */ jsx32(BreadcrumbPage, { children: item.label }) : /* @__PURE__ */ jsx32(BreadcrumbLink, { href: item.href, children: item.label }) })
  ] }, item.href ?? item.label)) }) });
}
function PageHeader({
  title,
  description,
  breadcrumbs,
  action,
  badge
}) {
  return /* @__PURE__ */ jsxs15("header", { className: "mv-page-header", children: [
    breadcrumbs,
    /* @__PURE__ */ jsxs15("div", { className: "mv-between", children: [
      /* @__PURE__ */ jsxs15("h1", { children: [
        title,
        " ",
        badge
      ] }),
      action
    ] }),
    description && /* @__PURE__ */ jsx32("div", { className: "mv-muted", children: description })
  ] });
}
function Modal({
  title,
  description,
  children,
  footer,
  open,
  onOpenChange,
  trigger,
  className
}) {
  const infoId = React4.useId();
  return /* @__PURE__ */ jsxs15(Dialog, { open, onOpenChange, children: [
    trigger && /* @__PURE__ */ jsx32(DialogTrigger, { asChild: true, children: trigger }),
    /* @__PURE__ */ jsxs15(
      DialogContent,
      {
        className,
        "aria-describedby": description ? infoId : void 0,
        children: [
          /* @__PURE__ */ jsxs15(DialogHeader, { children: [
            /* @__PURE__ */ jsx32(DialogTitle, { children: title }),
            description && /* @__PURE__ */ jsx32(DialogDescription, { id: infoId, children: description })
          ] }),
          children,
          footer && /* @__PURE__ */ jsx32(DialogFooter, { children: footer })
        ]
      }
    )
  ] });
}
function ConfirmationDialog({
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  destructive = false,
  ...props
}) {
  return /* @__PURE__ */ jsx32(
    Modal,
    {
      ...props,
      footer: /* @__PURE__ */ jsxs15(Fragment2, { children: [
        /* @__PURE__ */ jsx32(DialogClose, { asChild: true, children: /* @__PURE__ */ jsx32(Button, { variant: "secondary", children: cancelLabel }) }),
        /* @__PURE__ */ jsx32(DialogClose, { asChild: true, children: /* @__PURE__ */ jsx32(
          Button,
          {
            variant: destructive ? "destructive" : "primary",
            onClick: onConfirm,
            children: confirmLabel
          }
        ) })
      ] })
    }
  );
}
function SideInspector({
  open,
  onOpenChange,
  title,
  description,
  children
}) {
  const id = React4.useId();
  return /* @__PURE__ */ jsx32(Sheet, { open, onOpenChange, children: /* @__PURE__ */ jsxs15(SheetContent, { "aria-describedby": description ? id : void 0, children: [
    /* @__PURE__ */ jsxs15(SheetHeader, { children: [
      /* @__PURE__ */ jsx32(SheetTitle, { children: title }),
      description && /* @__PURE__ */ jsx32(SheetDescription, { id, children: description })
    ] }),
    /* @__PURE__ */ jsx32("div", { className: "mv-pad", children })
  ] }) });
}
function PageSkeleton({
  variant = "module",
  label = "Loading"
}) {
  return /* @__PURE__ */ jsxs15("div", { className: "mv-skeleton", children: [
    /* @__PURE__ */ jsx32("span", { className: "sr-only", role: "status", children: label }),
    /* @__PURE__ */ jsxs15("div", { "aria-hidden": true, className: "mv-stack", children: [
      /* @__PURE__ */ jsxs15("div", { children: [
        /* @__PURE__ */ jsx32(Skeleton, { className: "mv-skeleton-title" }),
        variant === "module" && /* @__PURE__ */ jsx32(Skeleton, { className: "mv-skeleton-sub" })
      ] }),
      variant === "module" && /* @__PURE__ */ jsx32("div", { className: "mv-skeleton-tiles", children: [0, 1, 2, 3].map((n) => /* @__PURE__ */ jsx32(Skeleton, {}, n)) }),
      /* @__PURE__ */ jsx32(Skeleton, { className: "mv-skeleton-panel" })
    ] })
  ] });
}
function StatePanel({
  kind,
  title,
  description,
  action,
  className
}) {
  return /* @__PURE__ */ jsxs15(
    "div",
    {
      className: cn("mv-state", className),
      role: kind === "error" ? "alert" : "status",
      children: [
        /* @__PURE__ */ jsx32("span", { className: "mv-state-art", "aria-hidden": true, "data-kind": kind }),
        /* @__PURE__ */ jsxs15("div", { children: [
          /* @__PURE__ */ jsx32("h2", { children: title }),
          description && /* @__PURE__ */ jsx32("div", { className: "mv-muted", children: description })
        ] }),
        action
      ]
    }
  );
}
function EmptyState(props) {
  return /* @__PURE__ */ jsx32(StatePanel, { kind: props.art ?? "folder", ...props });
}
function ErrorState(props) {
  return /* @__PURE__ */ jsx32(StatePanel, { kind: "error", ...props });
}
function NoAccessState(props) {
  return /* @__PURE__ */ jsx32(StatePanel, { kind: "lock", ...props });
}
function ReconnectState(props) {
  return /* @__PURE__ */ jsx32(StatePanel, { kind: "plug", ...props });
}
function LoadingState({
  label = "Loading",
  layout
}) {
  return layout ? /* @__PURE__ */ jsx32(PageSkeleton, { label, variant: layout }) : /* @__PURE__ */ jsx32("p", { role: "status", children: label });
}
function AdsPageState({
  state,
  children,
  title,
  description,
  action
}) {
  switch (state) {
    case "ready":
      return /* @__PURE__ */ jsx32(Fragment2, { children });
    case "empty":
      return /* @__PURE__ */ jsx32(
        EmptyState,
        {
          title: title ?? "No data yet",
          description,
          action
        }
      );
    case "syncing":
      return /* @__PURE__ */ jsx32(
        LoadingState,
        {
          layout: "module",
          label: title ?? "Syncing advertising data"
        }
      );
    case "unlinked":
    case "lost":
      return /* @__PURE__ */ jsx32(
        ReconnectState,
        {
          title: title ?? "Connect an ad platform",
          description,
          action
        }
      );
    default:
      return /* @__PURE__ */ jsxs15(Fragment2, { children: [
        /* @__PURE__ */ jsx32(AlertBanner, { title, children: description ?? {
          viewer: "View-only access",
          withheld: "Figures withheld",
          off: "Recommendations are off"
        }[state] }),
        children
      ] });
  }
}
function TrendBadge({
  direction,
  children,
  strong = false
}) {
  const Icon = direction === "increase" ? ChevronUp : ChevronDown2;
  return /* @__PURE__ */ jsxs15(
    Badge,
    {
      variant: "secondary",
      className: "mv-trend",
      "data-strong": strong,
      "data-tone": direction === "increase" ? "success" : "destructive",
      children: [
        /* @__PURE__ */ jsx32(Icon, { "aria-hidden": true }),
        /* @__PURE__ */ jsxs15("span", { className: "sr-only", children: [
          direction,
          " "
        ] }),
        children
      ]
    }
  );
}

// src/data.tsx
import * as React5 from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight as ChevronRight3,
  Columns3,
  X as X2
} from "lucide-react";
import { jsx as jsx33, jsxs as jsxs16 } from "react/jsx-runtime";
function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
  sizes = [10, 25, 50, 100],
  summary
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize)), current = Math.min(Math.max(1, page), pages);
  const actions = [
    { key: "First", to: 1, icon: ChevronFirst, off: current === 1 },
    { key: "Previous", to: current - 1, icon: ChevronLeft, off: current === 1 },
    {
      key: "Next",
      to: current + 1,
      icon: ChevronRight3,
      off: current === pages
    },
    { key: "Last", to: pages, icon: ChevronLast, off: current === pages }
  ];
  const buttons = actions.map((a) => /* @__PURE__ */ jsx33(
    Button,
    {
      variant: "ghost",
      size: 28,
      disabled: a.off,
      "aria-label": a.key + " page",
      onClick: () => onPageChange(a.to),
      children: /* @__PURE__ */ jsx33(a.icon, {})
    },
    a.key
  ));
  return /* @__PURE__ */ jsxs16("nav", { className: "mv-pager", "aria-label": "Pagination", children: [
    /* @__PURE__ */ jsxs16("div", { className: "mv-row", children: [
      buttons.slice(0, 2),
      /* @__PURE__ */ jsxs16("span", { "aria-live": "polite", children: [
        current,
        " / ",
        pages
      ] }),
      buttons.slice(2),
      summary
    ] }),
    onPageSizeChange && /* @__PURE__ */ jsx33(
      SelectField,
      {
        size: 28,
        prepend: true,
        label: "Rows per page",
        options: [.../* @__PURE__ */ new Set([...sizes, pageSize])].sort((a, b) => a - b).map((n) => ({ value: String(n), label: String(n) })),
        value: String(pageSize),
        onValueChange: (v) => onPageSizeChange(Number(v)),
        disabled: total < Math.min(...sizes)
      }
    )
  ] });
}
function DataTable({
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
  maxHeight = "65vh"
}) {
  const [page, setPage] = React5.useState(1), [size, setSize] = React5.useState(initialPageSize), [sort, setSort] = React5.useState(
    null
  ), [ids, setIds] = React5.useState(() => /* @__PURE__ */ new Set()), [widths, setWidths] = React5.useState({});
  const scroller = React5.useRef(null);
  const [overflows, setOverflows] = React5.useState(false);
  React5.useEffect(() => {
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
  const ordered = React5.useMemo(
    () => !sort || !sortable ? rows : [...rows].sort((a, b) => {
      const x = sortable(a), y = sortable(b);
      return sort.direction * (typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), void 0, {
        numeric: true
      }));
    }),
    [rows, sort, sortable]
  );
  const current = Math.max(1, Math.min(page, Math.ceil(ordered.length / size))), slice = ordered.slice((current - 1) * size, current * size);
  const selected = rows.filter((row) => ids.has(getRowId(row))), selectable = !!actions || !!onSelectionChange;
  function select(next) {
    const list = rows.map(getRowId).filter((id) => next.has(id));
    setIds(new Set(list));
    onSelectionChange?.(list);
  }
  function toggle(batch, checked) {
    const next = new Set(ids);
    for (const r of batch) {
      if (checked) next.add(getRowId(r));
      else next.delete(getRowId(r));
    }
    select(next);
  }
  function cycle(key) {
    setPage(1);
    setSort(
      (old) => old?.key !== key ? { key, direction: -1 } : old.direction === -1 ? { key, direction: 1 } : null
    );
  }
  const checkedCount = slice.filter((r) => ids.has(getRowId(r))).length;
  function setWidth(key, n) {
    setWidths((w) => ({ ...w, [key]: Math.max(72, Math.round(n)) }));
  }
  return /* @__PURE__ */ jsxs16(
    "div",
    {
      className: "mv-table-frame",
      "data-layout": layout,
      "data-frozen": frozen,
      "data-selection": selectable,
      children: [
        /* @__PURE__ */ jsx33(
          "div",
          {
            ref: scroller,
            className: "mv-table-scroll",
            style: { maxHeight },
            tabIndex: 0,
            role: "region",
            "aria-label": label,
            children: /* @__PURE__ */ jsxs16(
              "table",
              {
                className: "mv-table",
                "aria-label": label,
                style: {
                  minWidth: resize || layout === "full" ? columns.reduce(
                    (sum, c) => sum + (widths[c.id] ?? c.width ?? 160),
                    selectable ? 40 : 0
                  ) : void 0
                },
                children: [
                  /* @__PURE__ */ jsxs16("colgroup", { children: [
                    selectable && /* @__PURE__ */ jsx33("col", { style: { width: 40 } }),
                    columns.map((c) => /* @__PURE__ */ jsx33("col", { style: { width: widths[c.id] ?? c.width } }, c.id))
                  ] }),
                  /* @__PURE__ */ jsx33("thead", { children: /* @__PURE__ */ jsxs16("tr", { children: [
                    selectable && /* @__PURE__ */ jsx33("th", { className: "mv-check-cell", children: /* @__PURE__ */ jsx33(
                      Checkbox,
                      {
                        "aria-label": "Select all rows on this page",
                        disabled: !slice.length,
                        checked: checkedCount === 0 ? false : checkedCount === slice.length ? true : "indeterminate",
                        onCheckedChange: (v) => toggle(slice, v === true)
                      }
                    ) }),
                    columns.map((c, i) => /* @__PURE__ */ jsxs16(
                      "th",
                      {
                        "data-first": i === 0,
                        "data-number": !!c.numeric,
                        scope: "col",
                        "aria-sort": sort?.key === c.id ? sort.direction === 1 ? "ascending" : "descending" : void 0,
                        children: [
                          c.sortValue ? /* @__PURE__ */ jsxs16(
                            "button",
                            {
                              className: "mv-sort",
                              onClick: () => cycle(c.id),
                              type: "button",
                              children: [
                                c.label,
                                sort?.key === c.id ? sort.direction === 1 ? /* @__PURE__ */ jsx33(ArrowUp, {}) : /* @__PURE__ */ jsx33(ArrowDown, {}) : /* @__PURE__ */ jsx33(ArrowUpDown, {})
                              ]
                            }
                          ) : c.label,
                          " ",
                          c.help && /* @__PURE__ */ jsx33(InfoTip, { label: "About " + c.label, children: c.help }),
                          resize && i < columns.length - 1 && /* @__PURE__ */ jsx33(
                            "span",
                            {
                              className: "mv-resizer",
                              role: "separator",
                              "aria-orientation": "vertical",
                              "aria-label": "Resize " + c.label,
                              "aria-valuemin": 72,
                              "aria-valuenow": widths[c.id] ?? c.width ?? 160,
                              tabIndex: 0,
                              onKeyDown: (e) => {
                                if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
                                  e.preventDefault();
                                  setWidth(
                                    c.id,
                                    (widths[c.id] ?? c.width ?? 160) + (e.key === "ArrowLeft" ? -8 : 8)
                                  );
                                }
                              },
                              onPointerDown: (e) => {
                                const el = e.currentTarget, x = e.clientX, w = el.parentElement.offsetWidth;
                                el.setPointerCapture(e.pointerId);
                                el.onpointermove = (event) => setWidth(c.id, w + event.clientX - x);
                                el.onlostpointercapture = () => {
                                  el.onpointermove = null;
                                  el.onlostpointercapture = null;
                                };
                              }
                            }
                          )
                        ]
                      },
                      c.id
                    ))
                  ] }) }),
                  /* @__PURE__ */ jsxs16("tbody", { children: [
                    slice.map((r) => /* @__PURE__ */ jsxs16("tr", { "data-selected": ids.has(getRowId(r)), children: [
                      selectable && /* @__PURE__ */ jsx33("td", { className: "mv-check-cell", children: /* @__PURE__ */ jsx33(
                        Checkbox,
                        {
                          "aria-label": "Select " + getRowId(r),
                          checked: ids.has(getRowId(r)),
                          onCheckedChange: (v) => toggle([r], v === true)
                        }
                      ) }),
                      columns.map((c, i) => /* @__PURE__ */ jsx33("td", { "data-first": i === 0, "data-number": !!c.numeric, children: c.render(r) }, c.id))
                    ] }, getRowId(r))),
                    !rows.length && /* @__PURE__ */ jsx33("tr", { children: /* @__PURE__ */ jsx33("td", { colSpan: columns.length + Number(selectable), children: empty }) })
                  ] }),
                  showTotals && /* @__PURE__ */ jsx33("tfoot", { children: /* @__PURE__ */ jsxs16("tr", { children: [
                    selectable && /* @__PURE__ */ jsx33("td", {}),
                    columns.map((c, i) => /* @__PURE__ */ jsx33("td", { "data-first": i === 0, "data-number": !!c.numeric, children: c.total ? c.total(rows) : i === 0 ? "Total" : null }, c.id))
                  ] }) })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsx33(
          Pagination,
          {
            page: current,
            pageSize: size,
            total: rows.length,
            sizes: pageSizes,
            onPageChange: setPage,
            onPageSizeChange: (s) => {
              setSize(s);
              setPage(1);
            },
            summary
          }
        ),
        selected.length > 0 && actions && /* @__PURE__ */ jsxs16("div", { className: "mv-bulk", role: "group", "aria-label": "Selection actions", children: [
          /* @__PURE__ */ jsxs16("span", { "aria-live": "polite", children: [
            selected.length,
            " selected"
          ] }),
          actions.map((a) => /* @__PURE__ */ jsx33(
            Button,
            {
              size: 28,
              variant: "secondary",
              disabled: a.disabled?.(selected),
              onClick: () => a.run(selected),
              children: a.label
            },
            a.label
          )),
          /* @__PURE__ */ jsx33(
            Button,
            {
              size: 28,
              variant: "secondary",
              "aria-label": "Clear selection",
              onClick: () => select(/* @__PURE__ */ new Set()),
              children: /* @__PURE__ */ jsx33(X2, {})
            }
          )
        ] })
      ]
    }
  );
}
function ColumnPicker({
  columns,
  visible,
  onChange,
  label = "Columns"
}) {
  return /* @__PURE__ */ jsxs16(DropdownMenu, { children: [
    /* @__PURE__ */ jsx33(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxs16(Button, { variant: "secondary", size: 28, children: [
      /* @__PURE__ */ jsx33(Columns3, {}),
      label
    ] }) }),
    /* @__PURE__ */ jsx33(DropdownMenuContent, { align: "end", children: columns.map((o) => /* @__PURE__ */ jsx33(
      DropdownMenuCheckboxItem,
      {
        checked: !!o.required || visible.includes(o.value),
        disabled: o.disabled || o.required,
        onSelect: (e) => e.preventDefault(),
        onCheckedChange: (checked) => onChange(
          checked ? [.../* @__PURE__ */ new Set([...visible, o.value])] : visible.filter((id) => id !== o.value)
        ),
        children: o.label
      },
      o.value
    )) })
  ] });
}
function TableToolbar({
  children,
  actions,
  label = "Table controls"
}) {
  return /* @__PURE__ */ jsxs16("div", { className: "mv-toolbar", role: "group", "aria-label": label, children: [
    /* @__PURE__ */ jsx33("div", { className: "mv-row", children }),
    actions && /* @__PURE__ */ jsx33("div", { className: "mv-row", children: actions })
  ] });
}
function FilterBar({
  children,
  filters,
  onClear
}) {
  return /* @__PURE__ */ jsxs16("div", { className: "mv-row", "aria-label": "Filters", children: [
    children,
    filters.map((f) => /* @__PURE__ */ jsxs16(
      Button,
      {
        variant: "secondary",
        size: 28,
        "aria-label": "Remove " + f.label,
        onClick: f.remove,
        children: [
          f.label,
          /* @__PURE__ */ jsx33(X2, { size: 12 })
        ]
      },
      f.id
    )),
    filters.length > 0 && onClear && /* @__PURE__ */ jsx33(Button, { variant: "ghost", size: 28, onClick: onClear, children: "Clear all" })
  ] });
}
function DateRange({
  label = "Date range",
  start,
  end,
  onApply
}) {
  const [open, setOpen] = React5.useState(false), [from, setFrom] = React5.useState(start), [to, setTo] = React5.useState(end);
  return /* @__PURE__ */ jsx33(
    Modal,
    {
      title: label,
      open,
      onOpenChange: (v) => {
        if (v) {
          setFrom(start);
          setTo(end);
        }
        setOpen(v);
      },
      trigger: /* @__PURE__ */ jsxs16(Button, { size: 28, variant: "secondary", children: [
        start,
        " \u2013 ",
        end
      ] }),
      children: /* @__PURE__ */ jsxs16(
        "form",
        {
          className: "mv-stack",
          onSubmit: (e) => {
            e.preventDefault();
            if (from && to && from <= to) {
              onApply(from, to);
              setOpen(false);
            }
          },
          children: [
            /* @__PURE__ */ jsxs16("label", { children: [
              "From",
              /* @__PURE__ */ jsx33(
                "input",
                {
                  type: "date",
                  required: true,
                  value: from,
                  max: to,
                  onChange: (e) => setFrom(e.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ jsxs16("label", { children: [
              "To",
              /* @__PURE__ */ jsx33(
                "input",
                {
                  type: "date",
                  required: true,
                  value: to,
                  min: from,
                  onChange: (e) => setTo(e.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ jsxs16("div", { className: "mv-end", children: [
              /* @__PURE__ */ jsx33(Button, { variant: "secondary", onClick: () => setOpen(false), children: "Cancel" }),
              /* @__PURE__ */ jsx33(Button, { type: "submit", children: "Apply" })
            ] })
          ]
        }
      )
    }
  );
}
function SavedViews({
  views,
  value,
  onSelect,
  onSave,
  onDelete
}) {
  const [open, setOpen] = React5.useState(false), [name, setName] = React5.useState(""), [busy, setBusy] = React5.useState(false), [error, setError] = React5.useState("");
  const fieldId = React5.useId();
  return /* @__PURE__ */ jsxs16("div", { className: "mv-row", children: [
    views.length > 0 && /* @__PURE__ */ jsxs16(DropdownMenu, { children: [
      /* @__PURE__ */ jsx33(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxs16(
        Button,
        {
          className: "mv-saved-select",
          variant: "secondary",
          size: 32,
          "aria-label": "Saved view",
          children: [
            "Saved view:",
            " ",
            /* @__PURE__ */ jsx33("span", { children: views.find((v) => v.value === value)?.label ?? "Choose view" }),
            "\u2304"
          ]
        }
      ) }),
      /* @__PURE__ */ jsx33(DropdownMenuContent, { children: views.map((v) => /* @__PURE__ */ jsxs16("div", { className: "mv-saved-item", children: [
        /* @__PURE__ */ jsx33(
          DropdownMenuItem,
          {
            disabled: v.disabled,
            onSelect: () => onSelect(v.value),
            children: v.label
          }
        ),
        onDelete && /* @__PURE__ */ jsx33(
          DropdownMenuItem,
          {
            "aria-label": "Delete " + v.label,
            onSelect: () => onDelete(v.value),
            children: /* @__PURE__ */ jsx33(X2, { size: 14 })
          }
        )
      ] }, v.value)) })
    ] }),
    /* @__PURE__ */ jsxs16(
      Popover,
      {
        open,
        onOpenChange: (v) => {
          if (!busy) {
            setOpen(v);
            setName("");
            setError("");
          }
        },
        children: [
          /* @__PURE__ */ jsx33(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ jsx33(Button, { variant: "ghost", size: 32, className: "mv-save-view", children: "Save view" }) }),
          /* @__PURE__ */ jsx33(PopoverContent, { align: "start", children: /* @__PURE__ */ jsxs16(
            "form",
            {
              className: "mv-stack",
              onSubmit: async (e) => {
                e.preventDefault();
                if (!name.trim() || busy) return;
                setBusy(true);
                setError("");
                try {
                  await onSave(name.trim());
                  setOpen(false);
                  setName("");
                } catch (e2) {
                  setError(
                    e2 instanceof Error ? e2.message : "Could not save view"
                  );
                } finally {
                  setBusy(false);
                }
              },
              children: [
                /* @__PURE__ */ jsx33("label", { htmlFor: fieldId, children: "View name" }),
                /* @__PURE__ */ jsx33(
                  Input,
                  {
                    id: fieldId,
                    required: true,
                    value: name,
                    onChange: (e) => setName(e.target.value)
                  }
                ),
                error && /* @__PURE__ */ jsx33("p", { role: "alert", children: error }),
                /* @__PURE__ */ jsx33(Button, { type: "submit", disabled: busy || !name.trim(), children: "Save" })
              ]
            }
          ) })
        ]
      }
    )
  ] });
}

// src/charts.tsx
import * as React6 from "react";
import { ChartNoAxesCombined } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip as Tooltip2,
  Legend,
  ResponsiveContainer
} from "recharts";
import { Fragment as Fragment3, jsx as jsx34, jsxs as jsxs17 } from "react/jsx-runtime";
function ChartCard({
  title,
  data,
  series,
  kind,
  onKindChange,
  controls,
  description,
  height = 300
}) {
  const [local, setLocal] = React6.useState("line");
  const shape = kind ?? local, horizontal = shape === "bar", Chart = shape === "line" ? LineChart : BarChart;
  return /* @__PURE__ */ jsxs17("section", { className: "mv-chart", children: [
    /* @__PURE__ */ jsxs17("div", { className: "mv-toolbar", children: [
      controls,
      (!kind || onKindChange) && /* @__PURE__ */ jsx34(
        SegmentedTabs,
        {
          label: "Chart type",
          value: shape,
          onValueChange: (v) => {
            setLocal(v);
            onKindChange?.(v);
          },
          options: ["line", "column", "bar"].map((v) => ({
            value: v,
            label: v[0].toUpperCase() + v.slice(1)
          }))
        }
      )
    ] }),
    /* @__PURE__ */ jsxs17("div", { className: "mv-panel", children: [
      /* @__PURE__ */ jsxs17("h3", { children: [
        title,
        " ",
        description && /* @__PURE__ */ jsx34(InfoTip, { label: "About " + title, children: description })
      ] }),
      data.length && series.length ? /* @__PURE__ */ jsx34("div", { style: { height, minWidth: 0 }, children: /* @__PURE__ */ jsx34(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxs17(
        Chart,
        {
          data,
          layout: horizontal ? "vertical" : "horizontal",
          accessibilityLayer: true,
          margin: { top: 12, right: 16, bottom: 4, left: 16 },
          children: [
            /* @__PURE__ */ jsx34(CartesianGrid, { stroke: "var(--border)", strokeDasharray: "3 3" }),
            /* @__PURE__ */ jsx34(
              XAxis,
              {
                type: horizontal ? "number" : "category",
                dataKey: horizontal ? void 0 : "label",
                tick: { fontSize: 10, fill: "var(--muted-foreground)" }
              }
            ),
            /* @__PURE__ */ jsx34(
              YAxis,
              {
                width: "auto",
                type: horizontal ? "category" : "number",
                dataKey: horizontal ? "label" : void 0,
                tick: { fontSize: 10, fill: "var(--muted-foreground)" }
              }
            ),
            /* @__PURE__ */ jsx34(
              Tooltip2,
              {
                contentStyle: {
                  background: "var(--popover)",
                  borderColor: "var(--border)",
                  color: "var(--foreground)"
                }
              }
            ),
            /* @__PURE__ */ jsx34(Legend, {}),
            series.map((s, i) => {
              const color = s.color ?? "var(--viz-series-" + (i % 8 + 1) + ")";
              return shape === "line" ? /* @__PURE__ */ jsx34(
                Line,
                {
                  dataKey: s.key,
                  name: s.name,
                  stroke: color,
                  strokeWidth: 2,
                  dot: false,
                  isAnimationActive: false
                },
                s.key
              ) : /* @__PURE__ */ jsx34(
                Bar,
                {
                  dataKey: s.key,
                  name: s.name,
                  fill: color,
                  maxBarSize: 32,
                  isAnimationActive: false
                },
                s.key
              );
            })
          ]
        }
      ) }) }) : /* @__PURE__ */ jsx34("p", { role: "status", children: "No data for this selection" })
    ] })
  ] });
}
function KpiTile({
  label,
  value,
  help,
  trend,
  footnote,
  plot
}) {
  const values = plot?.data.map((p) => p[plot.series[0]?.key]).filter(
    (n) => typeof n === "number" && Number.isFinite(n)
  ) ?? [];
  const low = Math.min(...values), span = Math.max(...values) - low || 1;
  return /* @__PURE__ */ jsxs17("article", { className: "mv-panel mv-kpi", "data-expanded": values.length > 1, children: [
    /* @__PURE__ */ jsxs17("div", { className: "mv-kpi-head", children: [
      /* @__PURE__ */ jsx34("span", { children: label }),
      help && /* @__PURE__ */ jsx34(InfoTip, { label: "About " + label, children: help })
    ] }),
    /* @__PURE__ */ jsx34("strong", { children: value }),
    trend,
    /* @__PURE__ */ jsxs17("div", { className: "mv-between mv-kpi-foot", children: [
      /* @__PURE__ */ jsx34("span", { children: footnote }),
      plot && /* @__PURE__ */ jsx34(
        Modal,
        {
          className: "mv-full-dialog",
          title: plot.title,
          trigger: /* @__PURE__ */ jsxs17(Button, { variant: "link", size: 24, children: [
            /* @__PURE__ */ jsx34(ChartNoAxesCombined, {}),
            "Plot"
          ] }),
          children: /* @__PURE__ */ jsx34(ChartCard, { ...plot })
        }
      )
    ] }),
    values.length > 1 && /* @__PURE__ */ jsx34(
      "svg",
      {
        "aria-hidden": true,
        className: "mv-spark",
        viewBox: "0 0 100 20",
        preserveAspectRatio: "none",
        children: /* @__PURE__ */ jsx34(
          "polyline",
          {
            fill: "none",
            stroke: "var(--viz-series-1)",
            strokeWidth: "1.5",
            vectorEffect: "non-scaling-stroke",
            points: values.map(
              (n, i) => [
                100 * i / (values.length - 1),
                18 - 16 * (n - low) / span
              ].join(",")
            ).join(" ")
          }
        )
      }
    )
  ] });
}
function TableSummary({
  items
}) {
  return /* @__PURE__ */ jsx34("dl", { className: "mv-summary", children: items.map((i) => /* @__PURE__ */ jsxs17("div", { children: [
    /* @__PURE__ */ jsx34("dt", { children: i.label }),
    /* @__PURE__ */ jsx34("dd", { children: i.value })
  ] }, i.label)) });
}
function ScoreCard({
  label,
  score,
  max = 10,
  help,
  details
}) {
  return /* @__PURE__ */ jsx34(
    KpiTile,
    {
      label,
      value: /* @__PURE__ */ jsxs17(Fragment3, { children: [
        score,
        /* @__PURE__ */ jsxs17("small", { children: [
          "/",
          max
        ] })
      ] }),
      help,
      footnote: details
    }
  );
}

// src/flows.tsx
import * as React7 from "react";
import {
  PanelLeft,
  ChevronRight as ChevronRight4,
  Pencil,
  Trash2,
  Mail,
  KeyRound
} from "lucide-react";
import { Fragment as Fragment4, jsx as jsx35, jsxs as jsxs18 } from "react/jsx-runtime";
function ScopeBar(props) {
  return /* @__PURE__ */ jsx35("div", { className: "mv-toolbar", children: /* @__PURE__ */ jsx35(SelectField, { ...props, prepend: true }) });
}
function PageShell({
  groups,
  active,
  children,
  footer,
  brand = "merchant",
  collapsed,
  onCollapsedChange
}) {
  const [local, setLocal] = React7.useState(false);
  const rail = collapsed ?? local;
  return /* @__PURE__ */ jsxs18("div", { className: "mv-shell", "data-rail": rail, "data-brand": brand, children: [
    /* @__PURE__ */ jsxs18("aside", { children: [
      /* @__PURE__ */ jsx35(
        Button,
        {
          variant: "ghost",
          size: 32,
          "aria-label": rail ? "Open sidebar" : "Collapse sidebar",
          "aria-expanded": !rail,
          onClick: () => {
            setLocal(!rail);
            onCollapsedChange?.(!rail);
          },
          children: /* @__PURE__ */ jsx35(PanelLeft, {})
        }
      ),
      /* @__PURE__ */ jsx35("nav", { children: groups.map((g) => /* @__PURE__ */ jsxs18("section", { children: [
        /* @__PURE__ */ jsx35("h4", { children: g.label }),
        g.items.map((i) => /* @__PURE__ */ jsxs18(
          "a",
          {
            href: i.href,
            "aria-current": i.href === active ? "page" : void 0,
            title: i.label,
            children: [
              i.icon ?? /* @__PURE__ */ jsx35("b", { className: "mv-rail-fallback", "aria-hidden": true, children: i.label[0] }),
              /* @__PURE__ */ jsx35("span", { children: i.label })
            ]
          },
          i.href
        ))
      ] }, g.label)) }),
      footer
    ] }),
    /* @__PURE__ */ jsx35("main", { children })
  ] });
}
function ActionList({
  title,
  items
}) {
  return /* @__PURE__ */ jsxs18("section", { className: "mv-list", children: [
    /* @__PURE__ */ jsx35("h3", { children: title }),
    items.map((i) => /* @__PURE__ */ jsxs18("article", { children: [
      i.badge,
      i.details ? /* @__PURE__ */ jsx35(Disclosure, { label: i.title, children: i.details }) : /* @__PURE__ */ jsx35("strong", { children: i.title }),
      i.description && /* @__PURE__ */ jsx35("div", { className: "mv-muted", children: i.description }),
      i.action && /* @__PURE__ */ jsx35(
        Button,
        {
          variant: "link",
          size: 28,
          onClick: i.action.run,
          disabled: i.action.disabled,
          children: i.action.label
        }
      )
    ] }, i.id))
  ] });
}
function ActivityTimeline({
  title = "Execution timeline",
  events
}) {
  return /* @__PURE__ */ jsx35(ActionList, { title, items: events });
}
function AccessLog(props) {
  return /* @__PURE__ */ jsx35(DataTable, { ...props });
}
function RecommendationCard({
  title,
  children,
  status = "open",
  onApprove,
  onDismiss
}) {
  return /* @__PURE__ */ jsxs18("article", { className: "mv-panel mv-stack", children: [
    /* @__PURE__ */ jsx35("h3", { children: title }),
    children,
    status === "open" ? /* @__PURE__ */ jsxs18("div", { className: "mv-row", children: [
      /* @__PURE__ */ jsx35(Button, { onClick: onApprove, children: "Approve" }),
      /* @__PURE__ */ jsx35(Button, { variant: "secondary", onClick: onDismiss, children: "Dismiss" })
    ] }) : /* @__PURE__ */ jsx35(StatusBadge, { tone: status === "approved" ? "success" : "neutral", children: status === "approved" ? "Approved" : "Dismissed" })
  ] });
}
function RequestApprovalCard(props) {
  return /* @__PURE__ */ jsx35(RecommendationCard, { ...props });
}
function ConnectCard({
  provider,
  connected,
  action,
  children,
  logo
}) {
  return /* @__PURE__ */ jsxs18("article", { className: "mv-panel mv-stack", children: [
    /* @__PURE__ */ jsxs18("div", { className: "mv-row", children: [
      logo,
      /* @__PURE__ */ jsx35("h3", { children: provider }),
      /* @__PURE__ */ jsx35(StatusBadge, { tone: connected ? "success" : "neutral", children: connected ? "Connected" : "Disconnected" })
    ] }),
    children,
    /* @__PURE__ */ jsx35(
      Button,
      {
        variant: connected ? "secondary" : "primary",
        disabled: action.disabled,
        onClick: action.run,
        children: action.label
      }
    )
  ] });
}
function ConsentPanel({
  permissions,
  accepted,
  onChange
}) {
  return /* @__PURE__ */ jsxs18("section", { children: [
    /* @__PURE__ */ jsx35("ul", { children: permissions.map((p) => /* @__PURE__ */ jsx35("li", { children: p }, p)) }),
    /* @__PURE__ */ jsxs18("label", { className: "mv-row", children: [
      /* @__PURE__ */ jsx35(
        Checkbox,
        {
          checked: accepted,
          onCheckedChange: (v) => onChange(v === true)
        }
      ),
      "Allow these permissions"
    ] })
  ] });
}
function ChoosePreviewApply({
  label,
  options,
  preview,
  onApply,
  permissions
}) {
  const [value, setValue] = React7.useState(""), [step, setStep] = React7.useState(0), [consent, setConsent] = React7.useState(false), [busy, setBusy] = React7.useState(false), [error, setError] = React7.useState("");
  const lock = React7.useRef(false);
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
  if (step === 2) return /* @__PURE__ */ jsx35("p", { role: "status", children: "Changes applied" });
  return /* @__PURE__ */ jsxs18("div", { className: "mv-panel mv-stack", children: [
    step === 0 ? /* @__PURE__ */ jsxs18(Fragment4, { children: [
      /* @__PURE__ */ jsx35(
        SelectField,
        {
          label,
          options,
          value,
          onValueChange: setValue
        }
      ),
      /* @__PURE__ */ jsx35(
        Button,
        {
          disabled: !options.some((o) => o.value === value && !o.disabled),
          onClick: () => setStep(1),
          children: "Preview"
        }
      )
    ] }) : /* @__PURE__ */ jsxs18(Fragment4, { children: [
      preview(value),
      permissions && /* @__PURE__ */ jsx35(
        ConsentPanel,
        {
          permissions,
          accepted: consent,
          onChange: setConsent
        }
      ),
      /* @__PURE__ */ jsxs18("div", { className: "mv-row", children: [
        /* @__PURE__ */ jsx35(
          Button,
          {
            variant: "secondary",
            disabled: busy,
            onClick: () => {
              setStep(0);
              setConsent(false);
              setError("");
            },
            children: "Back"
          }
        ),
        /* @__PURE__ */ jsx35(
          Button,
          {
            disabled: busy || !!permissions && !consent,
            onClick: apply,
            children: busy ? "Applying\u2026" : "Apply"
          }
        )
      ] })
    ] }),
    error && /* @__PURE__ */ jsx35("p", { role: "alert", children: error })
  ] });
}
function ConnectFlow(props) {
  return /* @__PURE__ */ jsx35(ChoosePreviewApply, { ...props });
}
function RoleMatrix({
  modules,
  grants,
  onChange
}) {
  return /* @__PURE__ */ jsxs18("div", { className: "mv-role-matrix", children: [
    /* @__PURE__ */ jsxs18("div", { className: "mv-grants-head", children: [
      "Module ",
      /* @__PURE__ */ jsx35("span", { children: "None \xB7 Viewer \xB7 Manager" })
    ] }),
    modules.map((m) => /* @__PURE__ */ jsxs18("div", { children: [
      /* @__PURE__ */ jsx35("span", { children: m.label }),
      /* @__PURE__ */ jsx35(
        RadioGroup,
        {
          "aria-label": m.label,
          value: grants[m.value] ?? "none",
          onValueChange: (v) => onChange({ ...grants, [m.value]: v }),
          children: ["none", "viewer", "manager"].map((g) => /* @__PURE__ */ jsx35(
            RadioGroupItem,
            {
              value: g,
              "aria-label": m.label + " " + g
            },
            g
          ))
        }
      )
    ] }, m.value))
  ] });
}
function InviteDialog({
  open,
  onOpenChange,
  modules,
  onApply,
  member
}) {
  return /* @__PURE__ */ jsx35(
    Modal,
    {
      open,
      onOpenChange,
      title: member ? "Edit roles" : "Invite member",
      children: open && /* @__PURE__ */ jsx35(
        MemberForm,
        {
          modules,
          member,
          close: () => onOpenChange(false),
          onApply
        },
        member?.email ?? "invite"
      )
    }
  );
}
function MemberForm({
  modules,
  member,
  close,
  onApply
}) {
  const [email, setEmail] = React7.useState(member?.email ?? ""), [grants, setGrants] = React7.useState(member?.grants ?? {}), [busy, setBusy] = React7.useState(false), [error, setError] = React7.useState("");
  return /* @__PURE__ */ jsxs18(
    "form",
    {
      className: "mv-stack",
      onSubmit: async (e) => {
        e.preventDefault();
        if (busy) return;
        setBusy(true);
        setError("");
        try {
          await onApply({ email, grants });
          close();
        } catch (e2) {
          setError(e2 instanceof Error ? e2.message : "Could not save");
        } finally {
          setBusy(false);
        }
      },
      children: [
        /* @__PURE__ */ jsx35(FieldWrapper, { label: "Email", children: (props) => /* @__PURE__ */ jsx35(
          TextInput,
          {
            ...props,
            type: "email",
            required: true,
            readOnly: !!member,
            value: email,
            onChange: (e) => setEmail(e.target.value)
          }
        ) }),
        /* @__PURE__ */ jsx35(RoleMatrix, { modules, grants, onChange: setGrants }),
        error && /* @__PURE__ */ jsx35("p", { role: "alert", children: error }),
        /* @__PURE__ */ jsxs18("div", { className: "mv-row", children: [
          /* @__PURE__ */ jsx35(Button, { variant: "secondary", onClick: close, children: "Cancel" }),
          /* @__PURE__ */ jsx35(Button, { type: "submit", disabled: busy, children: member ? "Apply" : "Invite" })
        ] })
      ]
    }
  );
}
function MemberPromotion({ options }) {
  const [primary, ...items] = options.filter((option) => !option.disabled);
  if (!primary) return null;
  return items.length ? /* @__PURE__ */ jsx35(
    SplitButton,
    {
      variant: "secondary",
      size: 28,
      primary,
      items
    }
  ) : /* @__PURE__ */ jsx35(Button, { variant: "secondary", size: 28, onClick: primary.run, children: primary.label });
}
function MembersTable({
  members,
  modules,
  onEdit,
  onRemove,
  promotions
}) {
  const cols = [
    {
      id: "name",
      label: "User",
      render: (m) => /* @__PURE__ */ jsxs18(Fragment4, { children: [
        m.name,
        /* @__PURE__ */ jsx35("div", { className: "mv-muted", children: m.email })
      ] })
    },
    {
      id: "role",
      label: "Role",
      render: (m) => /* @__PURE__ */ jsx35(StatusBadge, { tone: m.role === "Owner" ? "warning" : "neutral", children: m.role })
    },
    ...["manager", "viewer"].map((g) => ({
      id: g,
      label: "Module " + g,
      render: (m) => {
        const list = modules.filter((o) => m.grants[o.value] === g);
        return list.length && list.length === modules.length ? /* @__PURE__ */ jsx35(Badge, { variant: "secondary", children: "All modules" }) : list.map((x) => /* @__PURE__ */ jsx35(Badge, { variant: "secondary", children: x.label }, x.value));
      }
    })),
    {
      id: "active",
      label: "Status",
      render: (m) => /* @__PURE__ */ jsx35(StatusBadge, { tone: m.active ? "success" : "neutral", children: m.active ? "Active" : "Pending" })
    },
    {
      id: "actions",
      label: "Actions",
      render: (m) => /* @__PURE__ */ jsxs18("div", { className: "mv-row", children: [
        promotions && /* @__PURE__ */ jsx35(MemberPromotion, { options: promotions(m) }),
        /* @__PURE__ */ jsx35(
          Button,
          {
            size: 28,
            variant: "secondary",
            "aria-label": "Edit " + m.name,
            onClick: () => onEdit(m),
            children: /* @__PURE__ */ jsx35(Pencil, {})
          }
        ),
        onRemove && m.role !== "Owner" && /* @__PURE__ */ jsx35(
          ConfirmationDialog,
          {
            title: "Remove " + m.name + "?",
            destructive: true,
            confirmLabel: "Remove",
            onConfirm: () => onRemove(m),
            trigger: /* @__PURE__ */ jsx35(
              Button,
              {
                variant: "secondary",
                size: 28,
                "aria-label": "Remove " + m.name,
                children: /* @__PURE__ */ jsx35(Trash2, {})
              }
            )
          }
        )
      ] })
    }
  ];
  return /* @__PURE__ */ jsx35(
    DataTable,
    {
      label: "Members",
      rows: members,
      columns: cols,
      getRowId: (m) => m.id
    }
  );
}
function OrganizationChooser({
  organizations,
  value,
  onSelect,
  onCreate,
  onSignOut
}) {
  const [open, setOpen] = React7.useState(false);
  return /* @__PURE__ */ jsxs18(Popover, { open, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsx35(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ jsxs18(Button, { variant: "secondary", children: [
      organizations.find((o) => o.value === value)?.label ?? "Choose organization",
      /* @__PURE__ */ jsx35(ChevronRight4, {})
    ] }) }),
    /* @__PURE__ */ jsxs18(PopoverContent, { "aria-label": "Organizations", className: "mv-stack", children: [
      organizations.map((o) => /* @__PURE__ */ jsxs18(
        Button,
        {
          variant: o.value === value ? "secondary" : "ghost",
          disabled: o.disabled,
          onClick: () => {
            onSelect(o.value);
            setOpen(false);
          },
          children: [
            o.icon,
            o.label
          ]
        },
        o.value
      )),
      onCreate && /* @__PURE__ */ jsx35(
        Button,
        {
          variant: organizations.length ? "secondary" : "primary",
          onClick: () => {
            setOpen(false);
            onCreate();
          },
          children: "Add new organization"
        }
      ),
      onSignOut && /* @__PURE__ */ jsx35(
        Button,
        {
          variant: "link",
          onClick: () => {
            setOpen(false);
            onSignOut();
          },
          children: "Sign out"
        }
      )
    ] })
  ] });
}
function EntryInput(props) {
  return /* @__PURE__ */ jsx35("div", { className: "mv-entry-input", children: /* @__PURE__ */ jsx35(TextInput, { ...props }) });
}
function SignInCard({
  step,
  onSubmit,
  onResend,
  error,
  onPasskey,
  onChangeAccount,
  resendAfter = 0,
  remember = false,
  onRememberChange,
  busy = false
}) {
  const [email, setEmail] = React7.useState(""), [code, setCode] = React7.useState("");
  const text = {
    email: "Sign in",
    code: "Enter your verification code",
    expired: "Code expired",
    locked: "Account locked",
    success: "Signed in"
  };
  return /* @__PURE__ */ jsxs18(
    "form",
    {
      className: "mv-panel mv-stack mv-entry",
      onSubmit: (e) => {
        e.preventDefault();
        if (!busy && (step === "email" || step === "code" && code.length === 6))
          onSubmit(step === "email" ? email : code);
      },
      children: [
        /* @__PURE__ */ jsx35("h2", { children: text[step] }),
        step === "email" && /* @__PURE__ */ jsx35(FieldWrapper, { label: "Email", children: (p) => /* @__PURE__ */ jsx35(
          EntryInput,
          {
            ...p,
            type: "text",
            icon: /* @__PURE__ */ jsx35(Mail, { size: 16 }),
            autoComplete: "username",
            required: true,
            value: email,
            onChange: (e) => setEmail(e.target.value)
          }
        ) }),
        step === "email" && onRememberChange && /* @__PURE__ */ jsxs18("label", { className: "mv-row", children: [
          /* @__PURE__ */ jsx35(
            Checkbox,
            {
              checked: remember,
              onCheckedChange: (v) => onRememberChange(v === true)
            }
          ),
          "Remember me"
        ] }),
        step === "email" && onPasskey && /* @__PURE__ */ jsxs18(
          Button,
          {
            variant: "secondary",
            disabled: busy,
            onClick: () => onPasskey(email),
            children: [
              /* @__PURE__ */ jsx35(KeyRound, {}),
              "Passkey"
            ]
          }
        ),
        ["code", "expired", "locked"].includes(step) && /* @__PURE__ */ jsx35(
          CodeInput,
          {
            disabled: busy || step !== "code",
            "aria-invalid": !!error,
            value: code,
            onChange: setCode,
            autoComplete: "one-time-code"
          }
        ),
        error && /* @__PURE__ */ jsx35("p", { role: "alert", children: error }),
        (step === "email" || step === "code") && /* @__PURE__ */ jsx35(
          Button,
          {
            type: "submit",
            disabled: busy || step === "code" && code.length !== 6,
            children: "Continue"
          }
        ),
        onResend && (step === "code" || step === "expired") && /* @__PURE__ */ jsx35(
          Button,
          {
            variant: "link",
            disabled: busy || resendAfter > 0,
            onClick: () => {
              setCode("");
              onResend();
            },
            children: resendAfter > 0 ? "Resend in " + resendAfter + "s" : "Resend code"
          }
        ),
        step !== "email" && step !== "success" && onChangeAccount && /* @__PURE__ */ jsx35(Button, { variant: "link", onClick: onChangeAccount, children: "Change account" })
      ]
    }
  );
}
export {
  AccessLog,
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  ActionList,
  ActivityTimeline,
  AdsPageState,
  Alert,
  AlertBanner,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
  AvatarLogo,
  Badge,
  BasisChip,
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Breadcrumbs,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ChartCard,
  Checkbox,
  ChoosePreviewApply,
  CodeInput,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  ColumnPicker,
  Combobox,
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  ConfirmationDialog,
  ConnectCard,
  ConnectFlow,
  ConsentPanel,
  CopyButton,
  DataTable,
  DateRange,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  Disclosure,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  EmptyState,
  EntryInput,
  ErrorState,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  FieldWrapper,
  FilterBar,
  Form,
  InfoTip,
  Input,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  InviteDialog,
  KpiTile,
  Label,
  LoadingState,
  MembersTable,
  Modal,
  NoAccessState,
  NumberInput,
  OrganizationChooser,
  PageHeader,
  PageShell,
  PageSkeleton,
  Pagination,
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  Progress,
  ProvenanceChip,
  RadioGroup,
  RadioGroupItem,
  RecommendationCard,
  ReconnectState,
  RequestApprovalCard,
  RoleMatrix,
  SavedViews,
  ScopeBar,
  ScoreCard,
  ScrollArea,
  ScrollBar,
  SearchInput,
  SegmentedTabs,
  Select,
  SelectContent,
  SelectField,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SideInspector,
  SignInCard,
  Skeleton,
  Slider,
  SourceChips,
  Spinner,
  SplitButton,
  StatusBadge,
  Switch,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  TableSummary,
  TableToolbar,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TextInput,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  TrendBadge,
  badgeVariants,
  buttonVariants,
  tabsListVariants
};
