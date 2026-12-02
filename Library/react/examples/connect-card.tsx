"use client";
import { useState } from "react";
import { ConnectCard } from "@mavam/design-system";
export default function Example() {
  const [connected, setConnected] = useState(false);
  return (
    <ConnectCard
      provider="Google Ads"
      connected={connected}
      action={{
        label: connected ? "Disconnect" : "Connect",
        run: () => setConnected(!connected),
      }}
    />
  );
}
