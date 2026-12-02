"use client";
import { useState } from "react";
import { MembersTable, InviteDialog, type Member } from "@mavam/design-system";
export default function Example() {
  const [open, setOpen] = useState(false);
  const modules = [{ label: "Ads", value: "ads" }];
  const [members, setMembers] = useState<Member[]>([
    {
      id: "r",
      name: "Rina",
      email: "rina@example.org",
      role: "Owner",
      active: true,
      grants: { ads: "manager" },
    },
  ]);
  return (
    <>
      <MembersTable
        members={members}
        modules={modules}
        onEdit={() => setOpen(true)}
      />
      <InviteDialog
        open={open}
        onOpenChange={setOpen}
        modules={modules}
        member={members[0]}
        onApply={(v) => setMembers([{ ...members[0], ...v }])}
      />
    </>
  );
}
