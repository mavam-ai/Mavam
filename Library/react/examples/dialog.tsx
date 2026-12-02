"use client";
import { Modal, Button } from "@mavam/design-system";
export default function Example() {
  return (
    <Modal title="Campaign details" trigger={<Button>Open dialog</Button>}>
      Campaign details for this period.
    </Modal>
  );
}
