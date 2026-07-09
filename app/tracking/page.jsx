'use client';

import { useState } from "react";
import { CargoShipment } from "@/api/entities";

const C = { navy: "#1B2E5E", green: "#3DAF4B", blue: "#5BB8D4", gray: "#F0F4F8", dark: "#0D1B3E" };
const LOGO = "https://media.base44.com/images/public/69c09ccee411c2a95fdb9709/7310823eb_dda7d6dd-5088-4990-a625-2e74ae560fa0.jpeg";

const STEPS = ["booked", "collected", "in-transit", "customs", "out-for-delivery", "delivered"];
const LABELS = {
  booked: "Booked",
  collected: "Collected",
  "in-transit": "In Transit",
  customs: "Customs Clearance",
  "out-for-delivery": "Out for Delivery",
  delivered: "Delivered",
};
const ICONS = {
  booked: "📋",
  collected: "📦",
  "in-transit": "✈️",
  customs: "🛃",
  "out-for-delivery": "🚚",
  delivered: "✅",
};
const SC = {
  booked: "#607D8B",
  collected: "#5BB8D4",
  "in-transit": "#3DAF4B",
  customs: "#9B59B6",
  "out-for-delivery": "#E67E22",
  delivered: "#27AE60",
  cancelled: "#E74C3C",
};

const fmtDate = d => d ? new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "TBC";
const fmtDateTime = d => d ? new Date(d).toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";

export default function Tracking() {
  const [input, setInput] = useState("");
  const [shipment, setShipment] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  // Pre-fill from URL param
  useState(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref") || params.get("tracking");
    if (ref) setInput(ref);
  });

  const track = async e => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setNotFound(false);
    setShipment(null);
    const res = await CargoShipment.filter({ tracking_number: input.trim().toUpperCase() });
    if (res && res.length > 0) {
      setShipment(res[0]);
    } else {
      setNotFound(true);
    }
    setLoading(false);
  };

  const idx = shipment ? STEPS.indexOf(shipment.status) : -1;
  const isCancelled = shipment?.status === "cancelled";

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, Arial, sans-serif", minHeight: "100vh", background: C.gray }}>
      {/* Navbar */}
      <nav style={{ background: C.navy, position: "sticky", top: 0, zIndex: 200, boxShadow: "0 2px 16px rgba(0,0,0,0.25)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <a href="/Home" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
            <img src={LOGO} alt="Cyto-Link" style={{ height: 52, borderRadius: 8, objectFit: "cover" }} />
            <div>
              <div style={{ color: C.green, fontWeight: 900, fontSize: 18, letterSpacing: 1 }}>CYTO-LINK LTD.</div>
              <div style={{ color: C.blue, fontSize: 11 }}>UK ↔ NIGERIA CARGO SPECIALISTS</div>
            </div>
          </a>
          <div style={{ display: "flex", gap: 10 }}>
            <a href="/Home#quote" style={{ background: C.green, color: "#fff", padding: "8px 18px", borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: "none" }}>Get a Quote</a>
            <a href="/Home" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", padding: "8px 18px", borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: "none" }}>← Home</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ background: `linear-gradient(150deg,${C.dark} 0%,${C.navy} 100%)`, color: "#fff", padding: "60px 24px 50px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(61,175,75,0.18)", border: "1px solid rgba(61,175,75,0.4)", color: C.green, padding: "5px 16px", borderRadius: 20, fontSize: 12, fontWeight: 700, marginBottom: 18 }}>
          📡 Real-Time Shipment Tracking
        </div>
        <h1 style={{ fontSize: "clamp(24px,4vw,42px)", fontWeight: 900, margin: "0 0 14px" }}>Track Your Cargo</h1>
        <p style={{ color: "#bcd4ff", fontSize: 15, maxWidth: 500, margin: "0 auto 36px", lineHeight: 1.7 }}>
          Enter your booking or tracking reference to see live status, location history and estimated delivery.
        </p>
        {/* Search bar */}
        <form onSubmit={track} style={{ display: "flex", gap: 10, maxWidth: 540, margin: "0 auto", justifyContent: "center" }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="e.g. CL-ABC12345"
            style={{ flex: 1, padding: "15px 20px", borderRadius: 10, border: "none", fontSize: 15, outline: "none", fontFamily: "monospace", fontWeight: 700, letterSpacing: 1 }}
          />
          <button type="submit" disabled={loading} style={{ background: C.green, color: "#fff", padding: "15px 28px", borderRadius: 10, border: "none", fontWeight: 800, fontSize: 15, cursor: "pointer", whiteSpace: "nowrap" }}>
            {loading ? "Searching..." : "🔍 Track"}
          </button>
        </form>
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "40px 20px 80px" }}>

        {/* Not found */}
        {notFound && (
          <div style={{ background: "#fff8e1", border: "1px solid #fbbf24", borderRadius: 14, padding: "28px 32px", textAlign: "center", color: "#92400e" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>⚠️</div>
            <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 8 }}>No Shipment Found</div>
            <p style={{ fontSize: 14, margin: 0 }}>We couldn't find a shipment for <strong>{input}</strong>. Please double-check your tracking number or contact us on WhatsApp.</p>
            <a href="https://wa.me/447397147412" target="_blank" style={{ display: "inline-block", marginTop: 16, background: "#25D366", color: "#fff", padding: "10px 22px", borderRadius: 8, fontWeight: 700, fontSize: 13, textDecoration: "none" }}>💬 Contact Support</a>
          </div>
        )}

        {/* Shipment result */}
        {shipment && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

            {/* Header card */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "24px 28px", boxShadow: "0 4px 20px rgba(0,0,0,0.07)", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
              <div>
                <div style={{ fontSize: 12, color: "#999", marginBottom: 4 }}>Tracking Number</div>
                <div style={{ fontFamily: "monospace", fontWeight: 900, fontSize: 24, color: C.navy }}>{shipment.tracking_number}</div>
                <div style={{ fontSize: 14, color: "#666", marginTop: 6 }}>{shipment.customer_name}</div>
                <div style={{ fontSize: 13, color: "#888" }}>{shipment.customer_email}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <span style={{ background: isCancelled ? "#E74C3C" : (idx === STEPS.length - 1 ? C.green : C.navy), color: "#fff", padding: "8px 20px", borderRadius: 20, fontWeight: 800, fontSize: 14 }}>
                  {isCancelled ? "❌ Cancelled" : ICONS[shipment.status] + " " + (LABELS[shipment.status] || shipment.status)}
                </span>
                <div style={{ marginTop: 10, fontSize: 13, color: "#888" }}>Est. Delivery: <strong style={{ color: C.navy }}>{fmtDate(shipment.estimated_delivery)}</strong></div>
              </div>
            </div>

            {/* Details grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 14 }}>
              {[
                ["Route", (shipment.route || "").replace("uk", "🇬🇧 UK").replace("nigeria", "🇳🇬 Nigeria").replace("-", " → ")],
                ["Method", shipment.shipping_type === "air" ? "✈️ Air Cargo" : "🚢 Sea Cargo"],
                ["Weight", shipment.weight ? `${shipment.weight} kg` : "—"],
                ["Cost", shipment.estimated_cost ? `£${shipment.estimated_cost}` : "—"],
                ["Origin", shipment.goods_origin || "—"],
                ["Destination", shipment.destination || "—"],
              ].map(([label, value]) => (
                <div key={label} style={{ background: "#fff", borderRadius: 12, padding: "14px 18px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                  <div style={{ fontSize: 11, color: "#999", marginBottom: 4 }}>{label}</div>
                  <div style={{ fontWeight: 700, color: C.navy, fontSize: 14 }}>{value}</div>
                </div>
              ))}
            </div>

            {/* Progress tracker */}
            {!isCancelled && (
              <div style={{ background: "#fff", borderRadius: 16, padding: "28px", boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}>
                <div style={{ fontWeight: 800, color: C.navy, fontSize: 16, marginBottom: 24 }}>📍 Shipment Progress</div>
                <div style={{ position: "relative" }}>
                  {/* Progress line */}
                  <div style={{ position: "absolute", top: 20, left: "5%", right: "5%", height: 4, background: "#e8eef5", borderRadius: 2, zIndex: 0 }}>
                    <div style={{ height: "100%", background: `linear-gradient(to right,${C.green},${C.blue})`, borderRadius: 2, width: idx >= 0 ? `${(idx / (STEPS.length - 1)) * 100}%` : "0%", transition: "width 0.8s ease" }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", position: "relative", zIndex: 1 }}>
                    {STEPS.map((step, i) => {
                      const done = i <= idx;
                      const current = i === idx;
                      return (
                        <div key={step} style={{ textAlign: "center", flex: 1 }}>
                          <div style={{
                            width: current ? 44 : 38, height: current ? 44 : 38,
                            borderRadius: "50%", margin: "0 auto 10px",
                            background: done ? (current ? C.green : "#d4f5da") : "#e8eef5",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: current ? 20 : 16,
                            border: current ? `3px solid ${C.navy}` : "none",
                            boxShadow: current ? "0 0 0 4px rgba(61,175,75,0.2)" : "none",
                            transition: "all 0.4s"
                          }}>
                            {done ? ICONS[step] : <span style={{ color: "#ccc", fontWeight: 700, fontSize: 13 }}>{i + 1}</span>}
                          </div>
                          <div style={{ fontSize: 10, fontWeight: current ? 800 : 500, color: done ? C.navy : "#bbb", lineHeight: 1.3, maxWidth: 60, margin: "0 auto" }}>
                            {LABELS[step]}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Description */}
            {shipment.description && (
              <div style={{ background: "#fff", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                <div style={{ fontWeight: 700, color: C.navy, fontSize: 14, marginBottom: 8 }}>📦 Cargo Description</div>
                <div style={{ color: "#555", fontSize: 14, lineHeight: 1.7 }}>{shipment.description}</div>
              </div>
            )}

            {/* Status update history */}
            {shipment.status_updates && shipment.status_updates.length > 0 && (
              <div style={{ background: "#fff", borderRadius: 16, padding: "24px 28px", boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}>
                <div style={{ fontWeight: 800, color: C.navy, fontSize: 16, marginBottom: 20 }}>🕐 Location & Status History</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                  {[...shipment.status_updates].reverse().map((u, i) => (
                    <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", paddingBottom: i < shipment.status_updates.length - 1 ? 20 : 0, position: "relative" }}>
                      {/* Timeline line */}
                      {i < shipment.status_updates.length - 1 && (
                        <div style={{ position: "absolute", left: 15, top: 30, width: 2, height: "calc(100% - 10px)", background: "#e8eef5" }} />
                      )}
                      <div style={{ width: 32, height: 32, borderRadius: "50%", background: i === 0 ? C.green : C.gray, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, zIndex: 1 }}>
                        <div style={{ width: 10, height: 10, borderRadius: "50%", background: i === 0 ? "#fff" : C.blue }} />
                      </div>
                      <div style={{ paddingTop: 5 }}>
                        <div style={{ fontWeight: 700, color: C.navy, fontSize: 13 }}>{u.note}</div>
                        <div style={{ fontSize: 12, color: "#999", marginTop: 2 }}>{fmtDateTime(u.date)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <div style={{ background: `linear-gradient(135deg,${C.navy},${C.dark})`, borderRadius: 16, padding: "28px 32px", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 4 }}>Need help with your shipment?</div>
                <div style={{ color: "#8aa4cc", fontSize: 13 }}>Our team is available 24/7 on WhatsApp.</div>
              </div>
              <a href={`https://wa.me/447397147412?text=Hello%20Cyto-Link%2C%20I%20need%20help%20with%20shipment%20${shipment.tracking_number}`} target="_blank"
                style={{ background: "#25D366", color: "#fff", padding: "12px 24px", borderRadius: 10, fontWeight: 800, fontSize: 14, textDecoration: "none" }}>
                💬 WhatsApp Support
              </a>
            </div>
          </div>
        )}

        {/* Prompt state */}
        {!shipment && !notFound && !loading && (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "#bbb" }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>📡</div>
            <div style={{ fontWeight: 700, color: C.navy, fontSize: 18, marginBottom: 8 }}>Enter your tracking number above</div>
            <div style={{ fontSize: 14 }}>Your tracking number was emailed to you when your booking was confirmed.</div>
          </div>
        )}
      </div>

      {/* Footer strip */}
      <div style={{ background: C.dark, color: "#4a6a8a", textAlign: "center", padding: "18px 20px", fontSize: 12 }}>
        © 2026 Cyto-Link Ltd. · +44 7397 147412 · info@cyto-link.uk
      </div>
    </div>
  );
}