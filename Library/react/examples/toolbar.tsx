"use client";
import { useState } from "react";
import {
  TableToolbar,
  SearchInput,
  SavedViews,
  type Choice,
  SelectField,
} from "@mavam/design-system";
export default function Example() {
  const options = [
    { value: "google", label: "Google Ads" },
    { value: "meta", label: "Meta Ads" },
  ];
  const [value, setValue] = useState("google");
  const [search, setSearch] = useState("");
  const [views, setViews] = useState<Choice[]>([]),
    [active, setActive] = useState("");
  return (
    <TableToolbar
      actions={
        <SelectField
          label="Provider"
          options={options}
          value={value}
          onValueChange={setValue}
          prepend
        />
      }
    >
      <SearchInput value={search} onValueChange={setSearch} />
      <SavedViews
        views={views}
        value={active}
        onSelect={setActive}
        onDelete={(id) =>
          setViews((list) => list.filter((v) => v.value !== id))
        }
        onSave={(label) => {
          const id = crypto.randomUUID();
          setViews((v) => [...v, { label, value: id }]);
          setActive(id);
        }}
      />
    </TableToolbar>
  );
}
