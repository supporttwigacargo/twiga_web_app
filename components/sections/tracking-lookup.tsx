"use client";

import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/form";
import { supabase } from "@/lib/supabase";

// Public tracking reads the Twiga Star Cargo management system
// (app.twigastarcargo.com) through the RPC `get_public_shipment_tracking`.
// That function returns only customer-safe fields: no customer names or
// contacts, prices, payments, invoices, internal notes or staff names.
type TimelineStep = { status: string; date: string | null; completed: boolean };
type TrackingResult = {
  tracking_number: string;
  current_status: string;
  origin?: string | null;
  destination?: string | null;
  shipment_method?: string | null;
  date_received?: string | null;
  estimated_date?: string | null;
  latest_update?: string | null;
  timeline?: TimelineStep[] | null;
};

const TRACKING_PATTERN = /^[A-Z0-9_-]{5,40}$/;
const NOT_FOUND = "Shipment not found. Check the tracking number on your cargo receipt and try again.";

function dateLabel(value?: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString();
}

function methodLabel(value?: string | null) {
  if (!value) return "—";
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}

function isTrackingResult(value: unknown): value is TrackingResult {
  const data = value as TrackingResult | null;
  return !!data && typeof data.tracking_number === "string" && typeof data.current_status === "string";
}

export function TrackingLookup({ compact = false }: { compact?: boolean; showSampleResult?: boolean }) {
  const [tracking, setTracking] = useState("");
  const [result, setResult] = useState<TrackingResult | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const requestId = useRef(0);

  async function lookup(raw: string) {
    const number = raw.trim().toUpperCase();
    if (!number) return;
    const id = ++requestId.current;
    setResult(null);
    setMessage("");
    if (!TRACKING_PATTERN.test(number)) {
      setMessage(NOT_FOUND);
      return;
    }
    if (!supabase) {
      setMessage("Tracking is temporarily unavailable. Please contact Twiga Star Cargo.");
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.rpc("get_public_shipment_tracking", { lookup_tracking_number: number });
      if (id !== requestId.current) return;
      if (error) throw error;
      if (!data) setMessage(NOT_FOUND);
      else if (isTrackingResult(data)) setResult(data);
      else throw new Error("Unexpected tracking response");
    } catch {
      if (id === requestId.current) setMessage("Unable to load tracking. Please try again or contact Twiga Star Cargo.");
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }

  // Deep links such as /tracking?number=TSC-SHP-20261201-0001
  useEffect(() => {
    if (compact) return;
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("number") || params.get("tracking") || "";
    if (fromUrl) {
      setTracking(fromUrl);
      void lookup(fromUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [compact]);

  const timeline = Array.isArray(result?.timeline) ? (result?.timeline ?? []) : [];

  return (
    <Card className="bg-white/95 p-5 shadow-premium backdrop-blur dark:bg-slate-900/95">
      <form className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]" onSubmit={event => { event.preventDefault(); void lookup(tracking); }}>
        <Input value={tracking} onChange={event => {
          requestId.current++;
          setTracking(event.target.value);
          setResult(null);
          setMessage("");
          setLoading(false);
        }} placeholder="Enter tracking number e.g. TSC-SHP-20261201-0001" aria-label="Tracking number" required maxLength={40} autoCapitalize="characters" spellCheck={false} />
        <Button type="submit" disabled={loading || !tracking.trim()} className="gap-2 whitespace-nowrap disabled:opacity-50">
          <Search size={18} /> {loading ? "Searching…" : "Track Cargo"}
        </Button>
      </form>
      <div aria-live="polite" aria-busy={loading}>
        {message && <p className="mt-4 text-sm text-slate-700 dark:text-slate-200">{message}</p>}
        {result && <div className="mt-5 rounded-lg bg-slate-50 p-4 dark:bg-slate-950">
          <div className="grid gap-4 md:grid-cols-2">
            <Info label="Tracking number" value={result.tracking_number} />
            <Info label="Status" value={result.current_status} />
            <Info label="Origin" value={result.origin || "—"} />
            <Info label="Destination" value={result.destination || "—"} />
            <Info label="Shipment method" value={methodLabel(result.shipment_method)} />
            <Info label="Received" value={dateLabel(result.date_received)} />
            {result.estimated_date && <Info label="Estimated arrival" value={dateLabel(result.estimated_date)} />}
            <Info label="Last updated" value={dateLabel(result.latest_update)} />
          </div>
          {!compact && timeline.length > 0 && <ol className="mt-6 space-y-4 border-l-2 border-brand-secondary pl-4">
            {timeline.map((step, index) => <li key={`${step.status}-${index}`} className={step.completed ? "" : "opacity-50"}>
              <p className="font-bold">{step.completed ? "✓ " : ""}{step.status}</p>
              <p className="text-sm text-slate-500">{step.completed ? dateLabel(step.date) : "Pending"}</p>
            </li>)}
          </ol>}
          {compact && <a className="mt-4 inline-block text-sm font-bold text-brand-secondary hover:underline" href={`/tracking?number=${encodeURIComponent(result.tracking_number)}`}>View full timeline →</a>}
        </div>}
      </div>
    </Card>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return <div><p className="text-xs font-black uppercase tracking-wider text-slate-500">{label}</p><p className="mt-1 break-words font-black text-brand-primary dark:text-white">{value}</p></div>;
}
