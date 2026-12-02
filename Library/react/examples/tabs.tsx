"use client";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@mavam/design-system";
export default function Example() {
  return (
    <Tabs defaultValue="campaigns">
      <TabsList aria-label="Ads">
        {["campaigns", "ad sets", "ads"].map((v) => (
          <TabsTrigger key={v} value={v}>
            {v}
          </TabsTrigger>
        ))}
      </TabsList>
      {["campaigns", "ad sets", "ads"].map((v) => (
        <TabsContent key={v} value={v}>
          Results for {v}
        </TabsContent>
      ))}
    </Tabs>
  );
}
