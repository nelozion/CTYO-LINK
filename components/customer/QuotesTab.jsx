'use client';

import { useState, useEffect } from "react";
import { CargoQuote } from "@/api/entities";

const C = { navy: "#1B2E5E", green: "#3DAF4B", blue: "#5BB8D4", gray: "#F0F4F8" };
const STATUS_COLORS = { pending: "#E67E22", confirmed: "#3DAF4B", "in-transit": "#5BB8D4", delivered: "#27AE60", cancelled: "#E74C3C" };
const fmtDate = d => d ? new Date(d).toLocaleDateString("en-GB") : "—";
const routeLabel = r => (r || "").replace("uk", "🇬🇧 UK").replace("nigeria", "🇳🇬 Nigeria").replace("-", " → ");

export default function QuotesTab({ user }) {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    CargoQuote.filter({ created_by: user.email }, "-created_date").then(r => {
      setQuotes(r || []);
      setLoading(false);
    });
  }, [user]);

  if (loading) return <div style={{ textAlign: "center", padding: 60, color: "#888" }}>Loading quotes...</div>;

  if (quotes.length === 0) return (
    <div style={{ textAlign: "center", padding: 60, background: "#fff", borderRadius: 14, color: "#bbb" }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
      <div style={{ fontSize: 16, fontWeight: 700, color: C.navy }}>No quotes yet</div>
      <div style={{ fontSize: 13, marginTop: 6 }}>Request a quote from the "Request Booking" tab.</div>
    </div>
  );

  return (
    <div>
      <div style={{ fontWeight: 900, color: C.navy, fontSize: 20, marginBottom: 20 }}>📋 My Quotes ({quotes.length})</div>
      <div style={{ display: "grid", gap: 12 }}>
        {quotes.map(q => (
          <div key={q.id} style={{ background: "#fff", borderRadius: 12, padding: "18px 22px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid #e8eef5", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ fontFamily: "monospace", fontWeight: 800, color: C.navy, fontSize: 15 }}>{q.quote_number}</div>
              <div style={{ fontSize: 12, color: "#888", marginTop: 3 }}>{fmtDate(q.created_date)} · {routeLabel(q.route)}</div>
              <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{q.shipping_type === "air" ? "✈️ Air Cargo" : "🚢 Sea Cargo"} · {q.chargeable_weight || q.total_weight || 0} kg</div>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 900, color: C.green, fontSize: 20 }}>£{q.estimated_cost}</div>
                <div style={{ fontSize: 11, color: "#999" }}>Estimated cost</div>
              </div>
              <span style={{ background: STATUS_COLORS[q.status] || "#999", color: "#fff", padding: "4px 12px", borderRadius: 12, fontSize: 11, fontWeight: 700, textTransform: "capitalize" }}>{q.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}