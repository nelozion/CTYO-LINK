'use client';

import { useState, useEffect } from "react";
import { CargoShipment } from "@/api/entities";

const C = { navy: "#1B2E5E", green: "#3DAF4B", blue: "#5BB8D4", gray: "#F0F4F8" };

const STATUS_STEPS = ["booked", "collected", "in-transit", "customs", "out-for-delivery", "delivered"];
const STATUS_LABELS = { booked: "Booked", collected: "Collected", "in-transit": "In Transit", customs: "Customs", "out-for-delivery": "Out for Delivery", delivered: "Delivered", cancelled: "Cancelled" };
const STATUS_COLORS = { booked: "#607D8B", collected: "#5BB8D4", "in-transit": "#3DAF4B", customs: "#9B59B6", "out-for-delivery": "#E67E22", delivered: "#27AE60", cancelled: "#E74C3C" };

const fmtDate = d => d ? new Date(d).toLocaleDateString("en-GB") : "—";
const fmtMoney = (c, v) => v ? `${c || "£"}${Number(v).toLocaleString()}` : "—";
const routeLabel = r => (r || "").replace("uk", "🇬🇧 UK").replace("nigeria", "🇳🇬 Nigeria").replace("-", " → ");

export default function ShipmentsTab({ user }) {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    if (!user) return;
    CargoShipment.filter({ created_by: user.email }, "-created_date").then(r => {
      setShipments(r || []);
      setLoading(false);
    });
  }, [user]);

  if (loading) return <div style={{ textAlign: "center", padding: 60, color: "#888" }}>Loading shipments...</div>;

  if (shipments.length === 0) return (
    <div style={{ textAlign: "center", padding: 60, background: "#fff", borderRadius: 14, color: "#bbb" }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>📦</div>
      <div style={{ fontSize: 16, fontWeight: 700, color: C.navy }}>No shipments yet</div>
      <div style={{ fontSize: 13, marginTop: 6 }}>Your shipment history will appear here once you book.</div>
    </div>
  );

  return (
    <div>
      <div style={{ fontWeight: 900, color: C.navy, fontSize: 20, marginBottom: 20 }}>🚢 My Shipments ({shipments.length})</div>
      <div style={{ display: "grid", gap: 14 }}>
        {shipments.map(s => {
          const stepIdx = STATUS_STEPS.indexOf(s.status);
          const isOpen = expanded === s.id;
          return (
            <div key={s.id} style={{ background: "#fff", borderRadius: 14, overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", border: "1px solid #e8eef5" }}>
              {/* Header */}
              <div onClick={() => setExpanded(isOpen ? null : s.id)} style={{ background: `linear-gradient(135deg,${C.navy},#243A6E)`, padding: "16px 20px", cursor: "pointer" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                  <div>
                    <div style={{ fontFamily: "monospace", fontWeight: 900, fontSize: 16, color: C.green }}>{s.tracking_number}</div>
                    <div style={{ color: "#8aa4cc", fontSize: 12, marginTop: 3 }}>{routeLabel(s.route)} · {s.shipping_type === "air" ? "✈️ Air" : "🚢 Sea"}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: 900, fontSize: 18, color: "#fff" }}>{fmtMoney(s.currency, s.estimated_cost)}</div>
                    <span style={{ background: STATUS_COLORS[s.status] || "#999", color: "#fff", padding: "3px 12px", borderRadius: 12, fontSize: 11, fontWeight: 700 }}>
                      {STATUS_LABELS[s.status] || s.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              {s.status !== "cancelled" && (
                <div style={{ padding: "12px 20px 6px", background: "#fafcff", borderBottom: "1px solid #f0f4f8" }}>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    {STATUS_STEPS.map((step, i) => {
                      const done = i <= stepIdx;
                      return (
                        <div key={step} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                            <div style={{ width: 20, height: 20, borderRadius: "50%", background: done ? (i === stepIdx ? C.navy : C.green) : "#d0dce8", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 800 }}>
                              {done && i !== stepIdx ? "✓" : ""}
                            </div>
                            <div style={{ fontSize: 8, color: done ? C.navy : "#bbb", fontWeight: done ? 700 : 400, marginTop: 3, textAlign: "center", whiteSpace: "nowrap" }}>
                              {STATUS_LABELS[step]}
                            </div>
                          </div>
                          {i < STATUS_STEPS.length - 1 && <div style={{ height: 2, flex: 1, background: i < stepIdx ? C.green : "#e0e8f0", minWidth: 6, marginBottom: 18 }} />}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Expanded details */}
              {isOpen && (
                <div style={{ padding: "16px 20px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10, marginBottom: 14 }}>
                    {[["Weight", `${s.weight || "—"} kg`], ["Est. Delivery", fmtDate(s.estimated_delivery)], ["Booked", fmtDate(s.created_date)], ["Description", s.description || "—"]].map(([l, v]) => (
                      <div key={l} style={{ background: C.gray, borderRadius: 8, padding: "10px 12px" }}>
                        <div style={{ fontSize: 10, color: "#999", marginBottom: 2 }}>{l}</div>
                        <div style={{ fontWeight: 600, color: C.navy, fontSize: 13 }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  {s.status_updates?.length > 0 && (
                    <div>
                      <div style={{ fontWeight: 700, color: C.navy, fontSize: 13, marginBottom: 8 }}>📋 Update History</div>
                      <div style={{ maxHeight: 180, overflowY: "auto", display: "flex", flexDirection: "column", gap: 6 }}>
                        {[...s.status_updates].reverse().map((u, i) => (
                          <div key={i} style={{ fontSize: 12, color: "#555", display: "flex", gap: 8 }}>
                            <div style={{ background: STATUS_COLORS[u.status] || C.blue, width: 7, height: 7, borderRadius: "50%", marginTop: 5, flexShrink: 0 }} />
                            <div>
                              <span style={{ color: "#999", fontSize: 11 }}>{new Date(u.date).toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
                              <div style={{ marginTop: 1, fontWeight: 500 }}>{u.note}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}