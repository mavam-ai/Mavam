"use client";
import { useState } from "react";
import { Pagination } from "@mavam/design-system";
export default function Example() {
  const [page, setPage] = useState(1),
    [size, setSize] = useState(25);
  return (
    <Pagination
      page={page}
      pageSize={size}
      total={73}
      onPageChange={setPage}
      onPageSizeChange={(n) => {
        setSize(n);
        setPage(1);
      }}
    />
  );
}
