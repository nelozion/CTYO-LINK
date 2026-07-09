'use client';

import { useState } from "react";
import { CargoShipment, CargoQuote } from "@/api/entities";

const C = { navy: "#1B2E5E", green: "#3DAF4B", blue: "#5BB8D4", gray: "#F0F4F8" };
const STATUS_LABELS = { booked: "Booked", collected: "Collected", "in-transit": "In Transit", customs: "Customs", "out-for-delivery": "Out for Delivery", delivered: "Delivered", cancelled: "Cancelled" };
const SC = { booked: "#607D8B", collected: "#5BB8D4", "in-transit": "#3DAF4B", customs: "#9B59B6", "out-for-delivery": "#E67E22", delivered: "#27AE60", cancelled: "#E74C3C", pending: "#E67E22", confirmed: "#3DAF4B" };
const fmtDate = d => d ? new Date(d).toLocaleDateString("en-GB") : "—";

export default function CustomerSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const search = async e => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const q = query.trim().toLowerCase();
    const [shipments, quotes] = await Promise.all([
      CargoShipment.list("-created_date", 500),
      CargoQuote.list("-created_date", 500),
    ]);
    const matchShip = (shipments || []).filter(s =>
      s.customer_name?.toLowerCase().includes(q) ||
      s.customer_email?.toLowerCase().includes(q) ||
      s.customer_phone?.includes(q) ||
      s.tracking_number?.toLowerCase().includes(q)
    );
    const matchQuote = (quotes || []).filter(qt =>
      qt.customer_name?.toLowerCase().includes(q) ||
      qt.customer_email?.toLowerCase().includes(q) ||
      qt.customer_phone?.includes(q) ||
      qt.quote_number?.toLowerCase().includes(q)
    );
    setResults({ shipments: matchShip, quotes: matchQuote });
    setLoading(false);
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontWeight: 900, color: C.navy, fontSize: 22, marginBottom: 6 }}>🔍 Customer Search</div>
        <div style={{ color: "#888", fontSize: 13 }}>Search by customer name, email, phone number, or tracking/quote number.</div>
      </div>

      <form onSubmit={search} style={{ display: "flex", gap: 10, marginBottom: 28, maxWidth: 600 }}>
        <input value={query} onChange={e => setQuery(e.target.value)}
          placeholder="Enter name, email, phone or tracking number..."
          style={{ flex: 1, padding: "13px 18px", borderRadius: 10, border: "2px solid #d0dce8", fontSize: 14, outline: "none" }}
          onFocus={e => e.target.style.borderColor = C.navy}
          onBlur={e => e.target.style.borderColor = "#d0dce8"} />
        <button type="submit" style={{ background: C.navy, color: "#fff", border: "none", padding: "13px 24px", borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
          {loading ? "..." : "🔍 Search"}
        </button>
      </form>

      {results && (
        <div>
          {/* Shipments */}
          <div style={{ fontWeight: 800, color: C.navy, fontSize: 16, marginBottom: 12 }}>
            🚢 Shipments ({results.shipments.length})
          </div>
          {results.shipments.length === 0 ? (
            <div style={{ background: "#fff", borderRadius: 10, padding: "20px 24px", color: "#bbb", marginBottom: 20, textAlign: "center" }}>No shipments found.</div>
          ) : (
            <div style={{ display: "grid", gap: 10, marginBottom: 24 }}>
              {results.shipments.map(s => (
                <div key={s.id} style={{ background: "#fff", borderRadius: 12, padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", border: "1px solid #e8eef5" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10 }}>
                    <div>
                      <div style={{ fontWeight: 800, color: C.navy, fontSize: 15 }}>{s.customer_name}</div>
                      <div style={{ fontSize: 12, color: "#888" }}>{s.customer_email} {s.customer_phone && `· ${s.customer_phone}`}</div>
                      <div style={{ fontFamily: "monospace", color: C.green, fontWeight: 700, fontSize: 13, marginTop: 4 }}>{s.tracking_number}</div>
                      <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>
                        {s.route?.replace("uk", "🇬🇧 UK").replace("nigeria", "🇳🇬 Nigeria").replace("-", " → ")} · {s.shipping_type === "air" ? "✈️ Air" : "🚢 Sea"} · {fmtDate(s.created_date)}
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontWeight: 900, color: C.navy, fontSize: 17 }}>£{s.estimated_cost}</div>
                      <span style={{ background: SC[s.status] || "#999", color: "#fff", padding: "3px 12px", borderRadius: 10, fontSize: 11, fontWeight: 700 }}>
                        {STATUS_LABELS[s.status] || s.status}
                      </span>
                      <div style={{ fontSize: 11, color: "#999", marginTop: 4 }}>Est. {fmtDate(s.estimated_delivery)}</div>
                    </div>
                  </div>
                  {s.description && (
                    <div style={{ background: C.gray, borderRadius: 7, padding: "7px 12px", fontSize: 12, color: "#555", marginTop: 10 }}>📦 {s.description}</div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Quotes */}
          <div style={{ fontWeight: 800, color: C.navy, fontSize: 16, marginBottom: 12 }}>
            📋 Quotes ({results.quotes.length})
          </div>
          {results.quotes.length === 0 ? (
            <div style={{ background: "#fff", borderRadius: 10, padding: "20px 24px", color: "#bbb", textAlign: "center" }}>No quotes found.</div>
          ) : (
            <div style={{ display: "grid", gap: 10 }}>
              {results.quotes.map(q => (
                <div key={q.id} style={{ background: "#fff", borderRadius: 12, padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", border: "1px solid #e8eef5", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                  <div>
                    <div style={{ fontWeight: 800, color: C.navy, fontSize: 15 }}>{q.customer_name}</div>
                    <div style={{ fontSize: 12, color: "#888" }}>{q.customer_email} {q.customer_phone && `· ${q.customer_phone}`}</div>
                    <div style={{ fontFamily: "monospace", color: C.blue, fontWeight: 700, fontSize: 13, marginTop: 3 }}>{q.quote_number}</div>
                    <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{fmtDate(q.created_date)}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: 900, color: C.green, fontSize: 17 }}>£{q.estimated_cost}</div>
                    <span style={{ background: SC[q.status] || "#999", color: "#fff", padding: "3px 12px", borderRadius: 10, fontSize: 11, fontWeight: 700 }}>{q.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}