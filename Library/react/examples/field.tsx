"use client";
import { useRef, useState } from "react";
import {
  Button,
  FieldWrapper,
  SelectField,
  SignInCard,
  TextInput,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@mavam/design-system";

const states = [
  "Available",
  "Empty",
  "Checking",
  "Bad address",
  "Taken, with suggestions",
  "Taken, no suggestions",
  "Check failed",
  "Creating",
  "Refused",
];
const options = (labels: string[]) =>
  labels.map((label) => ({ label, value: label }));

function MerchantFields({ state }: { state: string }) {
  const [name, setName] = useState(
    state === "Empty" ? "" : "Rina’s Glow Skincare",
  );
  const [slug, setSlug] = useState(
    state === "Empty"
      ? ""
      : state === "Bad address"
        ? "rg"
        : state.startsWith("Taken")
          ? "rinas-glow"
          : "rinas-glow-2",
  );
  const [nameEdited, setNameEdited] = useState(false);
  const [slugEdited, setSlugEdited] = useState(false);
  const [linked, setLinked] = useState(true);
  const address = useRef<HTMLInputElement>(null);
  const initial = !slugEdited;
  const taken = slug === "rinas-glow";
  const valid =
    slug.length >= 3 &&
    slug.length <= 63 &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
  const checking = initial && state === "Checking";
  const error =
    initial && state === "Check failed"
      ? "Availability check failed. Try another address."
      : initial && state === "Empty"
        ? ""
        : !valid
          ? "Use 3–63 lowercase letters, numbers or hyphens."
          : taken
            ? "This address is already taken."
            : "";
  return (
    <>
      <FieldWrapper
        label="Organization name"
        hint="Use the name your team recognizes."
        error={
          nameEdited && !name.trim() ? "Enter an organization name." : undefined
        }
      >
        {(props) => (
          <TextInput
            {...props}
            disabled={state === "Creating"}
            value={name}
            onChange={(event) => {
              const value = event.target.value;
              setNameEdited(true);
              setName(value);
              if (linked) {
                setSlugEdited(true);
                setSlug(
                  value
                    .toLowerCase()
                    .replace(/[’']/g, "")
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/^-|-$/g, ""),
                );
              }
            }}
          />
        )}
      </FieldWrapper>
      <FieldWrapper
        label="Web address"
        error={error}
        hint={
          checking
            ? "Checking availability…"
            : valid
              ? "This address is available."
              : undefined
        }
      >
        {(props) => (
          <TextInput
            {...props}
            ref={address}
            prepend="/org/"
            disabled={state === "Creating"}
            value={slug}
            onChange={(event) => {
              setLinked(false);
              setSlugEdited(true);
              setSlug(event.target.value);
            }}
          />
        )}
      </FieldWrapper>
      {taken && !(initial && state === "Taken, no suggestions") && (
        <Button
          variant="secondary"
          size={28}
          onClick={() => {
            setLinked(false);
            setSlugEdited(true);
            setSlug("rinas-glow-2");
            address.current?.focus();
          }}
        >
          Use rinas-glow-2
        </Button>
      )}
      <p className="mv-field-note">
        The web address is permanent once the organization is created.
      </p>
      {state === "Refused" && (
        <p className="mv-error" role="alert">
          The organization could not be created. Try again.
        </p>
      )}
    </>
  );
}

function Merchant() {
  const [state, setState] = useState(states[0]);
  const [emailError, setEmailError] = useState("");
  return (
    <div className="mv-field-grid">
      <article>
        <h2>Create organization</h2>
        <SelectField
          label="State"
          prepend
          options={options(states)}
          value={state}
          onValueChange={setState}
        />
        <MerchantFields state={state} key={state} />
      </article>
      <article>
        <h2>Invite a user</h2>
        <FieldWrapper
          label="Work email"
          error={emailError}
          hint="Enter the email address of a new team member."
        >
          {(props) => (
            <TextInput
              {...props}
              type="email"
              placeholder="name@company.com"
              onChange={({ currentTarget }) =>
                setEmailError(
                  currentTarget.value.trim().toLowerCase() ===
                    "rina@rinasglow.co"
                    ? "A user with this email already exists in the workspace."
                    : currentTarget.validity.typeMismatch
                      ? "Enter a valid email address."
                      : "",
                )
              }
            />
          )}
        </FieldWrapper>
        <p className="mv-field-note">
          Use rina@rinasglow.co to preview an existing member.
        </p>
      </article>
    </div>
  );
}

function Setting({
  label,
  initial = "",
  placeholder,
  client = false,
}: {
  label: string;
  initial?: string;
  placeholder?: string;
  client?: boolean;
}) {
  const [text, setText] = useState(initial);
  const value = text.trim();
  let valid = !value;
  if (value && client)
    valid = /^[\w-]+\.apps\.googleusercontent\.com$/.test(value);
  if (value && !client) {
    try {
      const url = new URL(value, "https://portal.invalid");
      valid = /^https:\/\//i.test(value)
        ? url.protocol === "https:"
        : /^\/(?!\/)/.test(value) && url.origin === "https://portal.invalid";
    } catch {
      valid = false;
    }
  }
  return (
    <FieldWrapper
      label={label}
      error={
        valid
          ? undefined
          : client
            ? "Enter a Google client ID ending in .apps.googleusercontent.com."
            : "Enter a full HTTPS address or a path starting with /."
      }
      hint={
        !value
          ? client
            ? "Google sign-in is disabled."
            : "No portal configured."
          : value === initial
            ? "Using the build default."
            : "Using the preview override."
      }
    >
      {(props) => (
        <TextInput
          {...props}
          value={text}
          placeholder={placeholder}
          onChange={(event) => setText(event.target.value)}
        />
      )}
    </FieldWrapper>
  );
}

function CopySetting({ label, value }: { label: string; value: string }) {
  const [status, setStatus] = useState("");
  return (
    <div className="mv-copy-setting">
      <strong>{label}</strong>
      <code>{value}</code>
      <Button
        variant="secondary"
        size={28}
        aria-label={"Copy " + label}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
            setStatus("Copied");
          } catch {
            setStatus("Copy failed");
          }
        }}
      >
        Copy
      </Button>
      <span role="status">{status}</span>
    </div>
  );
}

function Settings() {
  const origin = "https://wonderful-sea-04cf8e100.5.azurestaticapps.net";
  return (
    <div className="mv-field-grid">
      <article>
        <h2>Portals</h2>
        <Setting
          label="Merchant portal"
          initial="https://merchant-static.mav.am/org/{slug}"
        />
        <Setting
          label="Partner portal"
          placeholder="https://portal-demo.mav.am/"
        />
      </article>
      <article>
        <h2>Google sign-in</h2>
        <Setting
          client
          label="Google client ID"
          placeholder="1234567890-abc.apps.googleusercontent.com"
        />
        <CopySetting
          label="Authorized redirect URI"
          value={origin + "/auth/google/"}
        />
        <CopySetting label="Authorized JavaScript origin" value={origin} />
      </article>
    </div>
  );
}

function Entry() {
  const [step, setStep] = useState("Email");
  const [demoCode, setDemoCode] = useState("482613");
  function issueCode() {
    setDemoCode(
      String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000)),
    );
    setStep("Verification code");
  }
  return (
    <div className="mv-stack">
      <SelectField
        label="Step"
        prepend
        options={options([
          "Email",
          "Verification code",
          "Incorrect code",
          "Expired code",
        ])}
        value={step === "Verified" ? "Verification code" : step}
        onValueChange={setStep}
      />
      <SignInCard
        key={step}
        step={
          step === "Email"
            ? "email"
            : step === "Expired code"
              ? "expired"
              : step === "Verified"
                ? "success"
                : "code"
        }
        error={
          step === "Incorrect code" ? "Incorrect verification code." : undefined
        }
        onResend={issueCode}
        onChangeAccount={() => setStep("Email")}
        onSubmit={(value) => {
          if (step === "Email") issueCode();
          else setStep(value === demoCode ? "Verified" : "Incorrect code");
        }}
      />
      {["Verification code", "Incorrect code"].includes(step) && (
        <p className="mv-field-note">
          Demo code <b>{demoCode}</b> · No email is sent.
        </p>
      )}
    </div>
  );
}

export default function Example() {
  return (
    <Tabs defaultValue="merchant" className="mv-field-showcase">
      <TabsList variant="line" aria-label="Field examples">
        <TabsTrigger value="merchant">Merchant portal</TabsTrigger>
        <TabsTrigger value="settings">Demo settings</TabsTrigger>
        <TabsTrigger value="entry">Sign-in</TabsTrigger>
      </TabsList>
      <TabsContent value="merchant">
        <Merchant />
      </TabsContent>
      <TabsContent value="settings">
        <Settings />
      </TabsContent>
      <TabsContent value="entry">
        <Entry />
      </TabsContent>
    </Tabs>
  );
}
