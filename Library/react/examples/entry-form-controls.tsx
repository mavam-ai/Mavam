"use client";
import { EntryInput, FieldWrapper } from "@mavam/design-system";
export default function Example() {
  return (
    <FieldWrapper label="Work email">
      {(props) => <EntryInput {...props} type="email" autoComplete="email" />}
    </FieldWrapper>
  );
}
