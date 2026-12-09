"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select, Textarea } from "@/components/ui/form";
import { useT } from "@/components/layout/locale-provider";

export function QuoteForm() {
  const [sent, setSent] = useState(false);
  const labels = useT().quote;

  return (
    <Card className="p-6">
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Input placeholder={labels.name} required />
          <Input placeholder={labels.contact} required />
          <Select defaultValue={labels.serviceOptions[0]} key={labels.serviceOptions[0]}>
            {labels.serviceOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </Select>
          <Select defaultValue="AED">
            <option>AED</option>
            <option>TZS</option>
          </Select>
          <Input placeholder={labels.origin} />
          <Input placeholder={labels.destination} />
        </div>
        <Textarea rows={4} placeholder={labels.cargoDetails} />
        <Button type="submit">{labels.submit}</Button>
        {sent ? <p className="text-sm font-bold text-green-700">{labels.sent}</p> : null}
      </form>
    </Card>
  );
}
