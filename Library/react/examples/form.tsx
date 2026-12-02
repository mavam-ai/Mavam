"use client";
import { useState } from "react";
import { Form, FieldWrapper, TextInput, Button } from "@mavam/design-system";
export default function Example() {
  const [result, setResult] = useState("");
  return (
    <Form onSubmit={(data) => setResult(String(data.get("name")))}>
      <FieldWrapper label="Name">
        {(p) => <TextInput {...p} name="name" required />}
      </FieldWrapper>
      <Button type="submit">Apply</Button>
      <output>{result}</output>
    </Form>
  );
}
