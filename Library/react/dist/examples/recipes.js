"use client";

// examples/button.tsx
import { useState } from "react";
import { Button, SelectField, Switch } from "@mavam/design-system";
import { LoaderCircle, SquareDashed } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var variants = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link"
];
var options = (values) => values.map((value) => ({ label: value, value }));
function Example() {
  const [size, setSize] = useState(32);
  const [state, setState] = useState("Default");
  const [left, setLeft] = useState(false);
  const [right, setRight] = useState(false);
  const [spinner, setSpinner] = useState(false);
  const icon = /* @__PURE__ */ jsx(SquareDashed, { "aria-hidden": "true" });
  return /* @__PURE__ */ jsxs("div", { className: "mv-button-showcase", children: [
    /* @__PURE__ */ jsxs("div", { className: "mv-row", children: [
      /* @__PURE__ */ jsx(
        SelectField,
        {
          label: "Size",
          prepend: true,
          options: options(["32", "36", "28", "24"]),
          value: String(size),
          onValueChange: (value) => setSize(Number(value))
        }
      ),
      /* @__PURE__ */ jsx(
        SelectField,
        {
          label: "State",
          prepend: true,
          options: options([
            "Default",
            "Hover & Active",
            "Focus",
            "Disabled",
            "Invalid"
          ]),
          value: state,
          onValueChange: setState
        }
      ),
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx(Switch, { checked: left, onCheckedChange: setLeft }),
        " Left icon"
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx(Switch, { checked: right, onCheckedChange: setRight }),
        " Right icon"
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx(Switch, { checked: spinner, onCheckedChange: setSpinner }),
        " Spinner"
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mv-row", children: variants.map((variant) => /* @__PURE__ */ jsxs(
      Button,
      {
        size,
        variant,
        disabled: state === "Disabled",
        "aria-invalid": state === "Invalid" || void 0,
        "data-demo-state": state,
        children: [
          spinner && /* @__PURE__ */ jsx(LoaderCircle, { "aria-hidden": "true", className: "animate-spin" }),
          left && icon,
          variant[0].toUpperCase() + variant.slice(1),
          right && icon
        ]
      },
      variant
    )) })
  ] });
}

// examples/split-button.tsx
import { useState as useState2 } from "react";
import { SplitButton } from "@mavam/design-system";
import { Fragment, jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function Example2() {
  const [result, setResult] = useState2("");
  return /* @__PURE__ */ jsxs2(Fragment, { children: [
    /* @__PURE__ */ jsx2(
      SplitButton,
      {
        primary: { label: "Make owner", run: () => setResult("Owner") },
        items: [{ label: "Make admin", run: () => setResult("Admin") }]
      }
    ),
    /* @__PURE__ */ jsx2("output", { children: result })
  ] });
}

// examples/field.tsx
import { useRef, useState as useState3 } from "react";
import {
  Button as Button2,
  FieldWrapper,
  SelectField as SelectField2,
  SignInCard,
  TextInput,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent
} from "@mavam/design-system";
import { Fragment as Fragment2, jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var states = [
  "Available",
  "Empty",
  "Checking",
  "Bad address",
  "Taken, with suggestions",
  "Taken, no suggestions",
  "Check failed",
  "Creating",
  "Refused"
];
var options2 = (labels) => labels.map((label) => ({ label, value: label }));
function MerchantFields({ state }) {
  const [name, setName] = useState3(
    state === "Empty" ? "" : "Rina\u2019s Glow Skincare"
  );
  const [slug, setSlug] = useState3(
    state === "Empty" ? "" : state === "Bad address" ? "rg" : state.startsWith("Taken") ? "rinas-glow" : "rinas-glow-2"
  );
  const [nameEdited, setNameEdited] = useState3(false);
  const [slugEdited, setSlugEdited] = useState3(false);
  const [linked, setLinked] = useState3(true);
  const address = useRef(null);
  const initial = !slugEdited;
  const taken = slug === "rinas-glow";
  const valid = slug.length >= 3 && slug.length <= 63 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
  const checking = initial && state === "Checking";
  const error = initial && state === "Check failed" ? "Availability check failed. Try another address." : initial && state === "Empty" ? "" : !valid ? "Use 3\u201363 lowercase letters, numbers or hyphens." : taken ? "This address is already taken." : "";
  return /* @__PURE__ */ jsxs3(Fragment2, { children: [
    /* @__PURE__ */ jsx3(
      FieldWrapper,
      {
        label: "Organization name",
        hint: "Use the name your team recognizes.",
        error: nameEdited && !name.trim() ? "Enter an organization name." : void 0,
        children: (props) => /* @__PURE__ */ jsx3(
          TextInput,
          {
            ...props,
            disabled: state === "Creating",
            value: name,
            onChange: (event) => {
              const value = event.target.value;
              setNameEdited(true);
              setName(value);
              if (linked) {
                setSlugEdited(true);
                setSlug(
                  value.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
                );
              }
            }
          }
        )
      }
    ),
    /* @__PURE__ */ jsx3(
      FieldWrapper,
      {
        label: "Web address",
        error,
        hint: checking ? "Checking availability\u2026" : valid ? "This address is available." : void 0,
        children: (props) => /* @__PURE__ */ jsx3(
          TextInput,
          {
            ...props,
            ref: address,
            prepend: "/org/",
            disabled: state === "Creating",
            value: slug,
            onChange: (event) => {
              setLinked(false);
              setSlugEdited(true);
              setSlug(event.target.value);
            }
          }
        )
      }
    ),
    taken && !(initial && state === "Taken, no suggestions") && /* @__PURE__ */ jsx3(
      Button2,
      {
        variant: "secondary",
        size: 28,
        onClick: () => {
          setLinked(false);
          setSlugEdited(true);
          setSlug("rinas-glow-2");
          address.current?.focus();
        },
        children: "Use rinas-glow-2"
      }
    ),
    /* @__PURE__ */ jsx3("p", { className: "mv-field-note", children: "The web address is permanent once the organization is created." }),
    state === "Refused" && /* @__PURE__ */ jsx3("p", { className: "mv-error", role: "alert", children: "The organization could not be created. Try again." })
  ] });
}
function Merchant() {
  const [state, setState] = useState3(states[0]);
  const [emailError, setEmailError] = useState3("");
  return /* @__PURE__ */ jsxs3("div", { className: "mv-field-grid", children: [
    /* @__PURE__ */ jsxs3("article", { children: [
      /* @__PURE__ */ jsx3("h2", { children: "Create organization" }),
      /* @__PURE__ */ jsx3(
        SelectField2,
        {
          label: "State",
          prepend: true,
          options: options2(states),
          value: state,
          onValueChange: setState
        }
      ),
      /* @__PURE__ */ jsx3(MerchantFields, { state }, state)
    ] }),
    /* @__PURE__ */ jsxs3("article", { children: [
      /* @__PURE__ */ jsx3("h2", { children: "Invite a user" }),
      /* @__PURE__ */ jsx3(
        FieldWrapper,
        {
          label: "Work email",
          error: emailError,
          hint: "Enter the email address of a new team member.",
          children: (props) => /* @__PURE__ */ jsx3(
            TextInput,
            {
              ...props,
              type: "email",
              placeholder: "name@company.com",
              onChange: ({ currentTarget }) => setEmailError(
                currentTarget.value.trim().toLowerCase() === "rina@rinasglow.co" ? "A user with this email already exists in the workspace." : currentTarget.validity.typeMismatch ? "Enter a valid email address." : ""
              )
            }
          )
        }
      ),
      /* @__PURE__ */ jsx3("p", { className: "mv-field-note", children: "Use rina@rinasglow.co to preview an existing member." })
    ] })
  ] });
}
function Setting({
  label,
  initial = "",
  placeholder,
  client = false
}) {
  const [text, setText] = useState3(initial);
  const value = text.trim();
  let valid = !value;
  if (value && client)
    valid = /^[\w-]+\.apps\.googleusercontent\.com$/.test(value);
  if (value && !client) {
    try {
      const url = new URL(value, "https://portal.invalid");
      valid = /^https:\/\//i.test(value) ? url.protocol === "https:" : /^\/(?!\/)/.test(value) && url.origin === "https://portal.invalid";
    } catch {
      valid = false;
    }
  }
  return /* @__PURE__ */ jsx3(
    FieldWrapper,
    {
      label,
      error: valid ? void 0 : client ? "Enter a Google client ID ending in .apps.googleusercontent.com." : "Enter a full HTTPS address or a path starting with /.",
      hint: !value ? client ? "Google sign-in is disabled." : "No portal configured." : value === initial ? "Using the build default." : "Using the preview override.",
      children: (props) => /* @__PURE__ */ jsx3(
        TextInput,
        {
          ...props,
          value: text,
          placeholder,
          onChange: (event) => setText(event.target.value)
        }
      )
    }
  );
}
function CopySetting({ label, value }) {
  const [status, setStatus] = useState3("");
  return /* @__PURE__ */ jsxs3("div", { className: "mv-copy-setting", children: [
    /* @__PURE__ */ jsx3("strong", { children: label }),
    /* @__PURE__ */ jsx3("code", { children: value }),
    /* @__PURE__ */ jsx3(
      Button2,
      {
        variant: "secondary",
        size: 28,
        "aria-label": "Copy " + label,
        onClick: async () => {
          try {
            await navigator.clipboard.writeText(value);
            setStatus("Copied");
          } catch {
            setStatus("Copy failed");
          }
        },
        children: "Copy"
      }
    ),
    /* @__PURE__ */ jsx3("span", { role: "status", children: status })
  ] });
}
function Settings() {
  const origin = "https://wonderful-sea-04cf8e100.5.azurestaticapps.net";
  return /* @__PURE__ */ jsxs3("div", { className: "mv-field-grid", children: [
    /* @__PURE__ */ jsxs3("article", { children: [
      /* @__PURE__ */ jsx3("h2", { children: "Portals" }),
      /* @__PURE__ */ jsx3(
        Setting,
        {
          label: "Merchant portal",
          initial: "https://merchant-static.mav.am/org/{slug}"
        }
      ),
      /* @__PURE__ */ jsx3(
        Setting,
        {
          label: "Partner portal",
          placeholder: "https://portal-demo.mav.am/"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs3("article", { children: [
      /* @__PURE__ */ jsx3("h2", { children: "Google sign-in" }),
      /* @__PURE__ */ jsx3(
        Setting,
        {
          client: true,
          label: "Google client ID",
          placeholder: "1234567890-abc.apps.googleusercontent.com"
        }
      ),
      /* @__PURE__ */ jsx3(
        CopySetting,
        {
          label: "Authorized redirect URI",
          value: origin + "/auth/google/"
        }
      ),
      /* @__PURE__ */ jsx3(CopySetting, { label: "Authorized JavaScript origin", value: origin })
    ] })
  ] });
}
function Entry() {
  const [step, setStep] = useState3("Email");
  const [demoCode, setDemoCode] = useState3("482613");
  function issueCode() {
    setDemoCode(
      String(1e5 + crypto.getRandomValues(new Uint32Array(1))[0] % 9e5)
    );
    setStep("Verification code");
  }
  return /* @__PURE__ */ jsxs3("div", { className: "mv-stack", children: [
    /* @__PURE__ */ jsx3(
      SelectField2,
      {
        label: "Step",
        prepend: true,
        options: options2([
          "Email",
          "Verification code",
          "Incorrect code",
          "Expired code"
        ]),
        value: step === "Verified" ? "Verification code" : step,
        onValueChange: setStep
      }
    ),
    /* @__PURE__ */ jsx3(
      SignInCard,
      {
        step: step === "Email" ? "email" : step === "Expired code" ? "expired" : step === "Verified" ? "success" : "code",
        error: step === "Incorrect code" ? "Incorrect verification code." : void 0,
        onResend: issueCode,
        onChangeAccount: () => setStep("Email"),
        onSubmit: (value) => {
          if (step === "Email") issueCode();
          else setStep(value === demoCode ? "Verified" : "Incorrect code");
        }
      },
      step
    ),
    ["Verification code", "Incorrect code"].includes(step) && /* @__PURE__ */ jsxs3("p", { className: "mv-field-note", children: [
      "Demo code ",
      /* @__PURE__ */ jsx3("b", { children: demoCode }),
      " \xB7 No email is sent."
    ] })
  ] });
}
function Example3() {
  return /* @__PURE__ */ jsxs3(Tabs, { defaultValue: "merchant", className: "mv-field-showcase", children: [
    /* @__PURE__ */ jsxs3(TabsList, { variant: "line", "aria-label": "Field examples", children: [
      /* @__PURE__ */ jsx3(TabsTrigger, { value: "merchant", children: "Merchant portal" }),
      /* @__PURE__ */ jsx3(TabsTrigger, { value: "settings", children: "Demo settings" }),
      /* @__PURE__ */ jsx3(TabsTrigger, { value: "entry", children: "Sign-in" })
    ] }),
    /* @__PURE__ */ jsx3(TabsContent, { value: "merchant", children: /* @__PURE__ */ jsx3(Merchant, {}) }),
    /* @__PURE__ */ jsx3(TabsContent, { value: "settings", children: /* @__PURE__ */ jsx3(Settings, {}) }),
    /* @__PURE__ */ jsx3(TabsContent, { value: "entry", children: /* @__PURE__ */ jsx3(Entry, {}) })
  ] });
}

// examples/input.tsx
import { TextInput as TextInput2 } from "@mavam/design-system";
import { jsx as jsx4 } from "react/jsx-runtime";
function Example4() {
  return /* @__PURE__ */ jsx4(TextInput2, { "aria-label": "Campaign name", placeholder: "Campaign name" });
}

// examples/code-input.tsx
import { useState as useState4 } from "react";
import { CodeInput } from "@mavam/design-system";
import { jsx as jsx5 } from "react/jsx-runtime";
function Example5() {
  const [value, setValue] = useState4("");
  return /* @__PURE__ */ jsx5(CodeInput, { value, onChange: setValue });
}

// examples/textarea.tsx
import { Textarea } from "@mavam/design-system";
import { jsx as jsx6 } from "react/jsx-runtime";
function Example6() {
  return /* @__PURE__ */ jsx6(Textarea, { "aria-label": "Notes", placeholder: "Add a note" });
}

// examples/select.tsx
import { useState as useState5 } from "react";
import { SelectField as SelectField3 } from "@mavam/design-system";
import { jsx as jsx7 } from "react/jsx-runtime";
function Example7() {
  const options3 = [
    { value: "google", label: "Google Ads" },
    { value: "meta", label: "Meta Ads" }
  ];
  const [value, setValue] = useState5("google");
  return /* @__PURE__ */ jsx7(
    SelectField3,
    {
      label: "Provider",
      options: options3,
      value,
      onValueChange: setValue,
      prepend: true
    }
  );
}

// examples/checkbox.tsx
import { Checkbox, FieldLegend, FieldSet } from "@mavam/design-system";
import { jsx as jsx8, jsxs as jsxs4 } from "react/jsx-runtime";
function Example8() {
  return /* @__PURE__ */ jsxs4(FieldSet, { children: [
    /* @__PURE__ */ jsx8(FieldLegend, { variant: "label", children: "Campaigns to include" }),
    /* @__PURE__ */ jsxs4("label", { children: [
      /* @__PURE__ */ jsx8(Checkbox, { defaultChecked: true }),
      " Include archived campaigns"
    ] }),
    /* @__PURE__ */ jsxs4("label", { children: [
      /* @__PURE__ */ jsx8(Checkbox, {}),
      " Include paused campaigns"
    ] })
  ] });
}

// examples/radio.tsx
import { useId } from "react";
import { FieldLegend as FieldLegend2, FieldSet as FieldSet2, RadioGroup, RadioGroupItem } from "@mavam/design-system";
import { jsx as jsx9, jsxs as jsxs5 } from "react/jsx-runtime";
function Example9() {
  const legendId = useId();
  return /* @__PURE__ */ jsxs5(FieldSet2, { children: [
    /* @__PURE__ */ jsx9(FieldLegend2, { variant: "label", id: legendId, children: "Frequency" }),
    /* @__PURE__ */ jsx9(RadioGroup, { defaultValue: "daily", "aria-labelledby": legendId, children: ["daily", "weekly"].map((value) => /* @__PURE__ */ jsxs5("label", { children: [
      /* @__PURE__ */ jsx9(RadioGroupItem, { value }),
      " ",
      value
    ] }, value)) })
  ] });
}

// examples/switch.tsx
import { Switch as Switch2 } from "@mavam/design-system";
import { jsx as jsx10, jsxs as jsxs6 } from "react/jsx-runtime";
function Example10() {
  return /* @__PURE__ */ jsxs6("label", { children: [
    /* @__PURE__ */ jsx10(Switch2, {}),
    " Compare to previous period"
  ] });
}

// examples/slider.tsx
import { useState as useState6 } from "react";
import { Slider } from "@mavam/design-system";
import { Fragment as Fragment3, jsx as jsx11, jsxs as jsxs7 } from "react/jsx-runtime";
function Example11() {
  const [value, setValue] = useState6(35);
  return /* @__PURE__ */ jsxs7(Fragment3, { children: [
    /* @__PURE__ */ jsx11(
      Slider,
      {
        "aria-label": "Budget",
        value: [value],
        onValueChange: (v) => setValue(v[0])
      }
    ),
    /* @__PURE__ */ jsxs7("output", { children: [
      value,
      "%"
    ] })
  ] });
}

// examples/search-input.tsx
import { useState as useState7 } from "react";
import { SearchInput } from "@mavam/design-system";
import { jsx as jsx12 } from "react/jsx-runtime";
function Example12() {
  const [value, setValue] = useState7("");
  return /* @__PURE__ */ jsx12(SearchInput, { value, onValueChange: setValue });
}

// examples/date-range.tsx
import { useState as useState8 } from "react";
import { DateRange } from "@mavam/design-system";
import { jsx as jsx13 } from "react/jsx-runtime";
function Example13() {
  const [range, setRange] = useState8(["2026-05-01", "2026-05-31"]);
  return /* @__PURE__ */ jsx13(
    DateRange,
    {
      start: range[0],
      end: range[1],
      onApply: (s, e) => setRange([s, e])
    }
  );
}

// examples/form.tsx
import { useState as useState9 } from "react";
import { Form, FieldWrapper as FieldWrapper2, TextInput as TextInput3, Button as Button3 } from "@mavam/design-system";
import { jsx as jsx14, jsxs as jsxs8 } from "react/jsx-runtime";
function Example14() {
  const [result, setResult] = useState9("");
  return /* @__PURE__ */ jsxs8(Form, { onSubmit: (data) => setResult(String(data.get("name"))), children: [
    /* @__PURE__ */ jsx14(FieldWrapper2, { label: "Name", children: (p) => /* @__PURE__ */ jsx14(TextInput3, { ...p, name: "name", required: true }) }),
    /* @__PURE__ */ jsx14(Button3, { type: "submit", children: "Apply" }),
    /* @__PURE__ */ jsx14("output", { children: result })
  ] });
}

// examples/number-input.tsx
import { useState as useState10 } from "react";
import { NumberInput } from "@mavam/design-system";
import { jsx as jsx15 } from "react/jsx-runtime";
function Example15() {
  const [value, setValue] = useState10(50);
  return /* @__PURE__ */ jsx15(
    NumberInput,
    {
      label: "Budget",
      min: 0,
      value,
      onValueChange: setValue
    }
  );
}

// examples/combobox.tsx
import { useState as useState11 } from "react";
import { Combobox } from "@mavam/design-system";
import { jsx as jsx16 } from "react/jsx-runtime";
function Example16() {
  const options3 = [
    { value: "google", label: "Google Ads" },
    { value: "meta", label: "Meta Ads" }
  ];
  const [value, setValue] = useState11("google");
  return /* @__PURE__ */ jsx16(
    Combobox,
    {
      label: "Provider",
      options: options3,
      value,
      onValueChange: setValue
    }
  );
}

// examples/badge.tsx
import { Badge } from "@mavam/design-system";
import { jsx as jsx17 } from "react/jsx-runtime";
function Example17() {
  return /* @__PURE__ */ jsx17(Badge, { asChild: true, variant: "secondary-blue", children: /* @__PURE__ */ jsx17("a", { href: "#status-badge", children: "Status badges" }) });
}

// examples/status-badge.tsx
import { StatusBadge } from "@mavam/design-system";
import { jsx as jsx18 } from "react/jsx-runtime";
function Example18() {
  return /* @__PURE__ */ jsx18(StatusBadge, { tone: "success", presentation: "dot", children: "Active" });
}

// examples/card.tsx
import { Card, CardHeader, CardTitle, CardContent } from "@mavam/design-system";
import { jsx as jsx19, jsxs as jsxs9 } from "react/jsx-runtime";
function Example19() {
  return /* @__PURE__ */ jsxs9(Card, { children: [
    /* @__PURE__ */ jsx19(CardHeader, { children: /* @__PURE__ */ jsx19(CardTitle, { children: "Campaign" }) }),
    /* @__PURE__ */ jsx19(CardContent, { children: "Monthly performance summary" })
  ] });
}

// examples/tooltip.tsx
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  Button as Button4
} from "@mavam/design-system";
import { jsx as jsx20, jsxs as jsxs10 } from "react/jsx-runtime";
function Example20() {
  return /* @__PURE__ */ jsx20(TooltipProvider, { children: /* @__PURE__ */ jsxs10(Tooltip, { children: [
    /* @__PURE__ */ jsx20(TooltipTrigger, { asChild: true, children: /* @__PURE__ */ jsx20(Button4, { variant: "secondary", children: "Budget" }) }),
    /* @__PURE__ */ jsx20(TooltipContent, { children: "Monthly spending limit" })
  ] }) });
}

// examples/info-tip.tsx
import { InfoTip } from "@mavam/design-system";
import { jsx as jsx21 } from "react/jsx-runtime";
function Example21() {
  return /* @__PURE__ */ jsx21(InfoTip, { label: "About clicks", children: "Clicks as each platform counts them." });
}

// examples/tabs.tsx
import { Tabs as Tabs2, TabsList as TabsList2, TabsTrigger as TabsTrigger2, TabsContent as TabsContent2 } from "@mavam/design-system";
import { jsx as jsx22, jsxs as jsxs11 } from "react/jsx-runtime";
function Example22() {
  return /* @__PURE__ */ jsxs11(Tabs2, { defaultValue: "campaigns", children: [
    /* @__PURE__ */ jsx22(TabsList2, { "aria-label": "Ads", children: ["campaigns", "ad sets", "ads"].map((v) => /* @__PURE__ */ jsx22(TabsTrigger2, { value: v, children: v }, v)) }),
    ["campaigns", "ad sets", "ads"].map((v) => /* @__PURE__ */ jsxs11(TabsContent2, { value: v, children: [
      "Results for ",
      v
    ] }, v))
  ] });
}

// examples/dialog.tsx
import { Modal, Button as Button5 } from "@mavam/design-system";
import { jsx as jsx23 } from "react/jsx-runtime";
function Example23() {
  return /* @__PURE__ */ jsx23(Modal, { title: "Campaign details", trigger: /* @__PURE__ */ jsx23(Button5, { children: "Open dialog" }), children: "Campaign details for this period." });
}

// examples/dropdown.tsx
import { useState as useState12 } from "react";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  Button as Button6
} from "@mavam/design-system";
import { Fragment as Fragment4, jsx as jsx24, jsxs as jsxs12 } from "react/jsx-runtime";
function Example24() {
  const [result, setResult] = useState12("");
  return /* @__PURE__ */ jsxs12(Fragment4, { children: [
    /* @__PURE__ */ jsxs12(DropdownMenu, { children: [
      /* @__PURE__ */ jsx24(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsx24(Button6, { variant: "secondary", children: "Actions" }) }),
      /* @__PURE__ */ jsx24(DropdownMenuContent, { children: /* @__PURE__ */ jsx24(DropdownMenuItem, { onSelect: () => setResult("Archived"), children: "Archive" }) })
    ] }),
    /* @__PURE__ */ jsx24("output", { children: result })
  ] });
}

// examples/popover.tsx
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
  Button as Button7
} from "@mavam/design-system";
import { jsx as jsx25, jsxs as jsxs13 } from "react/jsx-runtime";
function Example25() {
  return /* @__PURE__ */ jsxs13(Popover, { children: [
    /* @__PURE__ */ jsx25(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ jsx25(Button7, { variant: "secondary", children: "Details" }) }),
    /* @__PURE__ */ jsx25(PopoverContent, { children: "Last synced today." })
  ] });
}

// examples/pagination.tsx
import { useState as useState13 } from "react";
import { Pagination } from "@mavam/design-system";
import { jsx as jsx26 } from "react/jsx-runtime";
function Example26() {
  const [page, setPage] = useState13(1), [size, setSize] = useState13(25);
  return /* @__PURE__ */ jsx26(
    Pagination,
    {
      page,
      pageSize: size,
      total: 73,
      onPageChange: setPage,
      onPageSizeChange: (n) => {
        setSize(n);
        setPage(1);
      }
    }
  );
}

// examples/breadcrumbs.tsx
import { Breadcrumbs } from "@mavam/design-system";
import { jsx as jsx27 } from "react/jsx-runtime";
function Example27() {
  return /* @__PURE__ */ jsx27(
    Breadcrumbs,
    {
      items: [
        { label: "Design system", href: "#button" },
        { label: "Breadcrumbs" }
      ]
    }
  );
}

// examples/separator.tsx
import { Separator } from "@mavam/design-system";
import { jsx as jsx28, jsxs as jsxs14 } from "react/jsx-runtime";
function Example28() {
  return /* @__PURE__ */ jsxs14("div", { children: [
    "Account",
    /* @__PURE__ */ jsx28(Separator, {}),
    "Campaigns"
  ] });
}

// examples/disclosure.tsx
import { Disclosure } from "@mavam/design-system";
import { jsx as jsx29 } from "react/jsx-runtime";
function Example29() {
  return /* @__PURE__ */ jsx29(Disclosure, { label: "Connection details", children: "Read-only access granted." });
}

// examples/segmented-tabs.tsx
import { useState as useState14 } from "react";
import { SegmentedTabs } from "@mavam/design-system";
import { jsx as jsx30 } from "react/jsx-runtime";
function Example30() {
  const options3 = [
    { value: "google", label: "Google Ads" },
    { value: "meta", label: "Meta Ads" }
  ];
  const [value, setValue] = useState14("google");
  return /* @__PURE__ */ jsx30(
    SegmentedTabs,
    {
      label: "Provider",
      options: options3,
      value,
      onValueChange: setValue,
      panels: { google: "Google campaigns", meta: "Meta campaigns" }
    }
  );
}

// examples/alert-banner.tsx
import { AlertBanner } from "@mavam/design-system";
import { jsx as jsx31 } from "react/jsx-runtime";
function Example31() {
  return /* @__PURE__ */ jsx31(AlertBanner, { title: "Reading the counts", tone: "neutral", children: "A dash means no measurement was reported." });
}

// examples/progress.tsx
import { Progress } from "@mavam/design-system";
import { jsx as jsx32 } from "react/jsx-runtime";
function Example32() {
  return /* @__PURE__ */ jsx32(Progress, { "aria-label": "Budget used", value: 60 });
}

// examples/spinner.tsx
import { Spinner, Button as Button8 } from "@mavam/design-system";
import { jsx as jsx33, jsxs as jsxs15 } from "react/jsx-runtime";
function Example33() {
  return /* @__PURE__ */ jsxs15(Button8, { disabled: true, children: [
    /* @__PURE__ */ jsx33(Spinner, { label: "Saving" }),
    "Saving"
  ] });
}

// examples/skeleton.tsx
import { PageSkeleton } from "@mavam/design-system";
import { jsx as jsx34 } from "react/jsx-runtime";
function Example34() {
  return /* @__PURE__ */ jsx34(PageSkeleton, { variant: "module" });
}

// examples/avatar-logo.tsx
import { AvatarLogo } from "@mavam/design-system";
import { jsx as jsx35 } from "react/jsx-runtime";
function Example35() {
  return /* @__PURE__ */ jsx35(AvatarLogo, { name: "Rina Santos", fallback: "RS" });
}

// examples/copy-button.tsx
import { CopyButton } from "@mavam/design-system";
import { jsx as jsx36 } from "react/jsx-runtime";
function Example36() {
  return /* @__PURE__ */ jsx36(CopyButton, { value: "report-125", label: "Copy report ID" });
}

// examples/page-shell.tsx
import { PageShell } from "@mavam/design-system";
import { jsx as jsx37 } from "react/jsx-runtime";
function Example37() {
  return /* @__PURE__ */ jsx37(
    PageShell,
    {
      active: "#page-shell",
      groups: [
        {
          label: "Workspace",
          items: [
            { label: "Overview", href: "#page-shell" },
            { label: "Reports", href: "#chart" }
          ]
        }
      ],
      children: /* @__PURE__ */ jsx37("h2", { children: "Overview" })
    }
  );
}

// examples/page-header.tsx
import { PageHeader, Badge as Badge2 } from "@mavam/design-system";
import { jsx as jsx38 } from "react/jsx-runtime";
function Example38() {
  return /* @__PURE__ */ jsx38(
    PageHeader,
    {
      title: "Orders",
      description: "Sales for the selected period.",
      badge: /* @__PURE__ */ jsx38(Badge2, { variant: "secondary", children: "May 2026" })
    }
  );
}

// examples/kpi-tile.tsx
import { KpiTile } from "@mavam/design-system";
import { jsx as jsx39 } from "react/jsx-runtime";
function Example39() {
  const chart = {
    title: "Weekly spend",
    series: [{ key: "spend", name: "Spend" }],
    data: [
      { label: "Week 1", spend: 110 },
      { label: "Week 2", spend: 182 },
      { label: "Week 3", spend: 145 }
    ]
  };
  return /* @__PURE__ */ jsx39(
    KpiTile,
    {
      label: "Spend",
      value: "$437",
      help: "Total spend for the selected period.",
      plot: chart
    }
  );
}

// examples/table-summary.tsx
import { TableSummary } from "@mavam/design-system";
import { jsx as jsx40 } from "react/jsx-runtime";
function Example40() {
  return /* @__PURE__ */ jsx40(
    TableSummary,
    {
      items: [
        { label: "Orders", value: 218 },
        { label: "Gross", value: "$23,261" }
      ]
    }
  );
}

// examples/score-card.tsx
import { ScoreCard } from "@mavam/design-system";
import { jsx as jsx41 } from "react/jsx-runtime";
function Example41() {
  return /* @__PURE__ */ jsx41(ScoreCard, { label: "Health", score: 6, max: 10, details: "Computed by portal" });
}

// examples/chart.tsx
import { ChartCard } from "@mavam/design-system";
import { jsx as jsx42 } from "react/jsx-runtime";
function Example42() {
  const chart = {
    title: "Weekly spend",
    series: [{ key: "spend", name: "Spend" }],
    data: [
      { label: "Week 1", spend: 110 },
      { label: "Week 2", spend: 182 },
      { label: "Week 3", spend: 145 }
    ]
  };
  return /* @__PURE__ */ jsx42(ChartCard, { ...chart });
}

// examples/basis-chip.tsx
import { BasisChip } from "@mavam/design-system";
import { jsx as jsx43 } from "react/jsx-runtime";
function Example43() {
  return /* @__PURE__ */ jsx43(BasisChip, { children: "12 weeks" });
}

// examples/source-chip.tsx
import { SourceChips } from "@mavam/design-system";
import { jsx as jsx44 } from "react/jsx-runtime";
function Example44() {
  return /* @__PURE__ */ jsx44(SourceChips, { sources: ["Google Ads", "Meta Ads"] });
}

// examples/provenance-chip.tsx
import { ProvenanceChip } from "@mavam/design-system";
import { jsx as jsx45 } from "react/jsx-runtime";
function Example45() {
  return /* @__PURE__ */ jsx45(ProvenanceChip, { source: "platform-reported" });
}

// examples/table.tsx
import { useState as useState15 } from "react";
import { DataTable } from "@mavam/design-system";
import { Fragment as Fragment5, jsx as jsx46 } from "react/jsx-runtime";
function Example46() {
  const [rows, setRows] = useState15([
    { id: "a", name: "Search", clicks: 12 },
    { id: "b", name: "Brand", clicks: 8 }
  ]);
  return /* @__PURE__ */ jsx46(Fragment5, { children: /* @__PURE__ */ jsx46(
    DataTable,
    {
      label: "Campaigns",
      rows,
      getRowId: (r) => r.id,
      resize: true,
      showTotals: true,
      columns: [
        {
          id: "name",
          label: "Name",
          render: (r) => r.name,
          sortValue: (r) => r.name
        },
        {
          id: "clicks",
          label: "Clicks",
          numeric: true,
          render: (r) => r.clicks,
          sortValue: (r) => r.clicks,
          total: (list) => list.reduce((sum, r) => sum + r.clicks, 0)
        }
      ],
      actions: [
        {
          label: "Archive",
          run: (batch) => setRows(rows.filter((r) => !batch.includes(r)))
        }
      ]
    }
  ) });
}

// examples/toolbar.tsx
import { useState as useState16 } from "react";
import {
  TableToolbar,
  SearchInput as SearchInput2,
  SavedViews,
  SelectField as SelectField4
} from "@mavam/design-system";
import { jsx as jsx47, jsxs as jsxs16 } from "react/jsx-runtime";
function Example47() {
  const options3 = [
    { value: "google", label: "Google Ads" },
    { value: "meta", label: "Meta Ads" }
  ];
  const [value, setValue] = useState16("google");
  const [search, setSearch] = useState16("");
  const [views, setViews] = useState16([]), [active, setActive] = useState16("");
  return /* @__PURE__ */ jsxs16(
    TableToolbar,
    {
      actions: /* @__PURE__ */ jsx47(
        SelectField4,
        {
          label: "Provider",
          options: options3,
          value,
          onValueChange: setValue,
          prepend: true
        }
      ),
      children: [
        /* @__PURE__ */ jsx47(SearchInput2, { value: search, onValueChange: setSearch }),
        /* @__PURE__ */ jsx47(
          SavedViews,
          {
            views,
            value: active,
            onSelect: setActive,
            onDelete: (id) => setViews((list) => list.filter((v) => v.value !== id)),
            onSave: (label) => {
              const id = crypto.randomUUID();
              setViews((v) => [...v, { label, value: id }]);
              setActive(id);
            }
          }
        )
      ]
    }
  );
}

// examples/column-picker.tsx
import { useState as useState17 } from "react";
import { ColumnPicker } from "@mavam/design-system";
import { jsx as jsx48 } from "react/jsx-runtime";
function Example48() {
  const [visible, setVisible] = useState17(["name", "spend"]);
  return /* @__PURE__ */ jsx48(
    ColumnPicker,
    {
      columns: [
        { label: "Name", value: "name", required: true },
        { label: "Spend", value: "spend" }
      ],
      visible,
      onChange: setVisible
    }
  );
}

// examples/side-inspector.tsx
import { useState as useState18 } from "react";
import { SideInspector, Button as Button9 } from "@mavam/design-system";
import { Fragment as Fragment6, jsx as jsx49, jsxs as jsxs17 } from "react/jsx-runtime";
function Example49() {
  const [open, setOpen] = useState18(false);
  return /* @__PURE__ */ jsxs17(Fragment6, { children: [
    /* @__PURE__ */ jsx49(Button9, { onClick: () => setOpen(true), children: "Inspect" }),
    /* @__PURE__ */ jsx49(SideInspector, { title: "Details", open, onOpenChange: setOpen, children: "Account information" })
  ] });
}

// examples/filter-bar.tsx
import { useState as useState19 } from "react";
import { FilterBar, Button as Button10 } from "@mavam/design-system";
import { jsx as jsx50 } from "react/jsx-runtime";
function Example50() {
  const [enabled, setEnabled] = useState19(false);
  return /* @__PURE__ */ jsx50(
    FilterBar,
    {
      filters: enabled ? [{ id: "active", label: "Active", remove: () => setEnabled(false) }] : [],
      onClear: () => setEnabled(false),
      children: /* @__PURE__ */ jsx50(Button10, { variant: "secondary", onClick: () => setEnabled(true), children: "Add filter" })
    }
  );
}

// examples/scope-bar.tsx
import { useState as useState20 } from "react";
import { ScopeBar } from "@mavam/design-system";
import { jsx as jsx51 } from "react/jsx-runtime";
function Example51() {
  const options3 = [
    { value: "google", label: "Google Ads" },
    { value: "meta", label: "Meta Ads" }
  ];
  const [value, setValue] = useState20("google");
  return /* @__PURE__ */ jsx51(
    ScopeBar,
    {
      label: "Provider",
      options: options3,
      value,
      onValueChange: setValue
    }
  );
}

// examples/action-list.tsx
import { ActionList } from "@mavam/design-system";
import { jsx as jsx52 } from "react/jsx-runtime";
function Example52() {
  return /* @__PURE__ */ jsx52(
    ActionList,
    {
      title: "Actions",
      items: [
        {
          id: "budget",
          title: "Review budget",
          details: "Spend is close to the monthly cap."
        }
      ]
    }
  );
}

// examples/recommendation-card.tsx
import { useState as useState21 } from "react";
import { RecommendationCard } from "@mavam/design-system";
import { jsx as jsx53 } from "react/jsx-runtime";
function Example53() {
  const [status, setStatus] = useState21(
    "open"
  );
  return /* @__PURE__ */ jsx53(
    RecommendationCard,
    {
      title: "Review budget change",
      status,
      onApprove: () => setStatus("approved"),
      onDismiss: () => setStatus("dismissed"),
      children: "Shift $15/day to Meta."
    }
  );
}

// examples/request-approval-card.tsx
import { useState as useState22 } from "react";
import { RequestApprovalCard } from "@mavam/design-system";
import { jsx as jsx54 } from "react/jsx-runtime";
function Example54() {
  const [status, setStatus] = useState22(
    "open"
  );
  return /* @__PURE__ */ jsx54(
    RequestApprovalCard,
    {
      title: "Review budget change",
      status,
      onApprove: () => setStatus("approved"),
      onDismiss: () => setStatus("dismissed"),
      children: "Shift $15/day to Meta."
    }
  );
}

// examples/confirm-dialog.tsx
import { useState as useState23 } from "react";
import { ConfirmationDialog, Button as Button11 } from "@mavam/design-system";
import { Fragment as Fragment7, jsx as jsx55, jsxs as jsxs18 } from "react/jsx-runtime";
function Example55() {
  const [result, setResult] = useState23("");
  return /* @__PURE__ */ jsxs18(Fragment7, { children: [
    /* @__PURE__ */ jsx55(
      ConfirmationDialog,
      {
        title: "Remove this item?",
        destructive: true,
        trigger: /* @__PURE__ */ jsx55(Button11, { children: "Review" }),
        onConfirm: () => setResult("Removed")
      }
    ),
    /* @__PURE__ */ jsx55("output", { children: result })
  ] });
}

// examples/connect-card.tsx
import { useState as useState24 } from "react";
import { ConnectCard } from "@mavam/design-system";
import { jsx as jsx56 } from "react/jsx-runtime";
function Example56() {
  const [connected, setConnected] = useState24(false);
  return /* @__PURE__ */ jsx56(
    ConnectCard,
    {
      provider: "Google Ads",
      connected,
      action: {
        label: connected ? "Disconnect" : "Connect",
        run: () => setConnected(!connected)
      }
    }
  );
}

// examples/connect-flow.tsx
import { useState as useState25 } from "react";
import { ConnectFlow } from "@mavam/design-system";
import { Fragment as Fragment8, jsx as jsx57, jsxs as jsxs19 } from "react/jsx-runtime";
function Example57() {
  const options3 = [
    { value: "google", label: "Google Ads" },
    { value: "meta", label: "Meta Ads" }
  ];
  const [result, setResult] = useState25("");
  return /* @__PURE__ */ jsxs19(Fragment8, { children: [
    /* @__PURE__ */ jsx57(
      ConnectFlow,
      {
        label: "Account",
        options: options3,
        permissions: ["Read campaign reports"],
        preview: (v) => /* @__PURE__ */ jsxs19("p", { children: [
          "Selected account: ",
          v
        ] }),
        onApply: setResult
      }
    ),
    /* @__PURE__ */ jsx57("output", { children: result })
  ] });
}

// examples/choose-preview-apply.tsx
import { useState as useState26 } from "react";
import { ChoosePreviewApply } from "@mavam/design-system";
import { Fragment as Fragment9, jsx as jsx58, jsxs as jsxs20 } from "react/jsx-runtime";
function Example58() {
  const options3 = [
    { value: "google", label: "Google Ads" },
    { value: "meta", label: "Meta Ads" }
  ];
  const [result, setResult] = useState26("");
  return /* @__PURE__ */ jsxs20(Fragment9, { children: [
    /* @__PURE__ */ jsx58(
      ChoosePreviewApply,
      {
        label: "Account",
        options: options3,
        permissions: ["Read campaign reports"],
        preview: (v) => /* @__PURE__ */ jsxs20("p", { children: [
          "Selected account: ",
          v
        ] }),
        onApply: setResult
      }
    ),
    /* @__PURE__ */ jsx58("output", { children: result })
  ] });
}

// examples/consent-panel.tsx
import { useState as useState27 } from "react";
import { ConsentPanel } from "@mavam/design-system";
import { jsx as jsx59 } from "react/jsx-runtime";
function Example59() {
  const [accepted, setAccepted] = useState27(false);
  return /* @__PURE__ */ jsx59(
    ConsentPanel,
    {
      permissions: ["Read account reports"],
      accepted,
      onChange: setAccepted
    }
  );
}

// examples/activity-timeline.tsx
import { ActivityTimeline } from "@mavam/design-system";
import { jsx as jsx60 } from "react/jsx-runtime";
function Example60() {
  return /* @__PURE__ */ jsx60(
    ActivityTimeline,
    {
      events: [
        {
          id: "sync",
          title: "Account synced",
          description: "May 31, 2026",
          details: "Campaign reports imported."
        }
      ]
    }
  );
}

// examples/access-log.tsx
import { AccessLog } from "@mavam/design-system";
import { jsx as jsx61 } from "react/jsx-runtime";
function Example61() {
  return /* @__PURE__ */ jsx61(
    AccessLog,
    {
      label: "Access history",
      rows: [{ id: "event-1", event: "Signed in" }],
      getRowId: (r) => r.id,
      columns: [{ id: "event", label: "Event", render: (r) => r.event }]
    }
  );
}

// examples/members-roles.tsx
import { useState as useState28 } from "react";
import { MembersTable, InviteDialog } from "@mavam/design-system";
import { Fragment as Fragment10, jsx as jsx62, jsxs as jsxs21 } from "react/jsx-runtime";
function Example62() {
  const [open, setOpen] = useState28(false);
  const modules = [{ label: "Ads", value: "ads" }];
  const [members, setMembers] = useState28([
    {
      id: "r",
      name: "Rina",
      email: "rina@example.org",
      role: "Owner",
      active: true,
      grants: { ads: "manager" }
    }
  ]);
  return /* @__PURE__ */ jsxs21(Fragment10, { children: [
    /* @__PURE__ */ jsx62(
      MembersTable,
      {
        members,
        modules,
        onEdit: () => setOpen(true)
      }
    ),
    /* @__PURE__ */ jsx62(
      InviteDialog,
      {
        open,
        onOpenChange: setOpen,
        modules,
        member: members[0],
        onApply: (v) => setMembers([{ ...members[0], ...v }])
      }
    )
  ] });
}

// examples/invite-dialog.tsx
import { useState as useState29 } from "react";
import { InviteDialog as InviteDialog2, Button as Button12 } from "@mavam/design-system";
import { Fragment as Fragment11, jsx as jsx63, jsxs as jsxs22 } from "react/jsx-runtime";
function Example63() {
  const [open, setOpen] = useState29(false);
  const [result, setResult] = useState29("");
  return /* @__PURE__ */ jsxs22(Fragment11, { children: [
    /* @__PURE__ */ jsx63(Button12, { onClick: () => setOpen(true), children: "Invite" }),
    /* @__PURE__ */ jsx63(
      InviteDialog2,
      {
        open,
        onOpenChange: setOpen,
        modules: [{ label: "Ads", value: "ads" }],
        onApply: (v) => setResult(v.email)
      }
    ),
    /* @__PURE__ */ jsx63("output", { children: result })
  ] });
}

// examples/empty-state.tsx
import { EmptyState } from "@mavam/design-system";
import { jsx as jsx64 } from "react/jsx-runtime";
function Example64() {
  return /* @__PURE__ */ jsx64(EmptyState, { title: "No campaigns yet" });
}

// examples/error-state.tsx
import { ErrorState } from "@mavam/design-system";
import { jsx as jsx65 } from "react/jsx-runtime";
function Example65() {
  return /* @__PURE__ */ jsx65(ErrorState, { title: "Could not load campaigns" });
}

// examples/no-access-state.tsx
import { NoAccessState } from "@mavam/design-system";
import { jsx as jsx66 } from "react/jsx-runtime";
function Example66() {
  return /* @__PURE__ */ jsx66(NoAccessState, { title: "Access required" });
}

// examples/reconnect-state.tsx
import { ReconnectState } from "@mavam/design-system";
import { jsx as jsx67 } from "react/jsx-runtime";
function Example67() {
  return /* @__PURE__ */ jsx67(ReconnectState, { title: "Reconnect your account" });
}

// examples/loading-state.tsx
import { LoadingState } from "@mavam/design-system";
import { jsx as jsx68 } from "react/jsx-runtime";
function Example68() {
  return /* @__PURE__ */ jsx68(LoadingState, { layout: "team" });
}

// examples/ads-page-states.tsx
import { AdsPageState } from "@mavam/design-system";
import { jsx as jsx69 } from "react/jsx-runtime";
function Example69() {
  return /* @__PURE__ */ jsx69(AdsPageState, { state: "viewer", title: "View-only access", children: "Campaign summary" });
}

// examples/organization-chooser.tsx
import { useState as useState30 } from "react";
import { OrganizationChooser } from "@mavam/design-system";
import { jsx as jsx70 } from "react/jsx-runtime";
function Example70() {
  const options3 = [
    { value: "google", label: "Rina\u2019s Glow" },
    { value: "meta", label: "North Studio" }
  ];
  const [value, setValue] = useState30("google");
  return /* @__PURE__ */ jsx70(
    OrganizationChooser,
    {
      organizations: options3,
      value,
      onSelect: setValue
    }
  );
}

// examples/sign-in-card.tsx
import { useState as useState31 } from "react";
import { SignInCard as SignInCard2 } from "@mavam/design-system";
import { jsx as jsx71 } from "react/jsx-runtime";
function Example71() {
  const [step, setStep] = useState31("email");
  return /* @__PURE__ */ jsx71(
    SignInCard2,
    {
      step,
      onSubmit: () => setStep(step === "email" ? "code" : "success"),
      onResend: () => setStep("code")
    }
  );
}

// examples/entry-form-controls.tsx
import { EntryInput, FieldWrapper as FieldWrapper3 } from "@mavam/design-system";
import { jsx as jsx72 } from "react/jsx-runtime";
function Example72() {
  return /* @__PURE__ */ jsx72(FieldWrapper3, { label: "Work email", children: (props) => /* @__PURE__ */ jsx72(EntryInput, { ...props, type: "email", autoComplete: "email" }) });
}

// examples/recipes.tsx
var recipes = {
  button: Example,
  "split-button": Example2,
  field: Example3,
  input: Example4,
  "code-input": Example5,
  textarea: Example6,
  select: Example7,
  checkbox: Example8,
  radio: Example9,
  switch: Example10,
  slider: Example11,
  "search-input": Example12,
  "date-range": Example13,
  form: Example14,
  "number-input": Example15,
  combobox: Example16,
  badge: Example17,
  "status-badge": Example18,
  card: Example19,
  tooltip: Example20,
  "info-tip": Example21,
  tabs: Example22,
  dialog: Example23,
  dropdown: Example24,
  popover: Example25,
  pagination: Example26,
  breadcrumbs: Example27,
  separator: Example28,
  disclosure: Example29,
  "segmented-tabs": Example30,
  "alert-banner": Example31,
  progress: Example32,
  spinner: Example33,
  skeleton: Example34,
  "avatar-logo": Example35,
  "copy-button": Example36,
  "page-shell": Example37,
  "page-header": Example38,
  "kpi-tile": Example39,
  "table-summary": Example40,
  "score-card": Example41,
  chart: Example42,
  "basis-chip": Example43,
  "source-chip": Example44,
  "provenance-chip": Example45,
  table: Example46,
  toolbar: Example47,
  "column-picker": Example48,
  "side-inspector": Example49,
  "filter-bar": Example50,
  "scope-bar": Example51,
  "action-list": Example52,
  "recommendation-card": Example53,
  "request-approval-card": Example54,
  "confirm-dialog": Example55,
  "connect-card": Example56,
  "connect-flow": Example57,
  "choose-preview-apply": Example58,
  "consent-panel": Example59,
  "activity-timeline": Example60,
  "access-log": Example61,
  "members-roles": Example62,
  "invite-dialog": Example63,
  "empty-state": Example64,
  "error-state": Example65,
  "no-access-state": Example66,
  "reconnect-state": Example67,
  "loading-state": Example68,
  "ads-page-states": Example69,
  "organization-chooser": Example70,
  "sign-in-card": Example71,
  "entry-form-controls": Example72
};
export {
  recipes
};
