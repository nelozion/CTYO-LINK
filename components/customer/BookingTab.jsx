'use client';

import { useState } from "react";
import { CargoQuote } from "@/api/entities";

const C = { navy: "#1B2E5E", green: "#3DAF4B", blue: "#5BB8D4", gray: "#F0F4F8" };

export default function BookingTab({ user, onBooked }) {
  const [form, setForm] = useState({
    customer_name: user?.full_name || "",
    customer_email: user?.email || "",
    customer_phone: user?.phone || "",
    shipping_type: "air",
    route: "uk-nigeria",
    pickup_address: user?.address || "",
    delivery_address: "",
    notes: "",
    items: [{ description: "", weight: "", length: "", width: "", height: "", quantity: 1 }],
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [qNum, setQNum] = useState("");

  const upd = (i, f, v) => { const it = [...form.items]; it[i] = { ...it[i], [f]: v }; setForm({ ...form, items: it }); };
  const addItem = () => setForm({ ...form, items: [...form.items, { description: "", weight: "", length: "", width: "", height: "", quantity: 1 }] });
  const rmItem = i => setForm({ ...form, items: form.items.filter((_, x) => x !== i) });

  const calc = () => {
    let tw = 0, tv = 0, cbm = 0;
    form.items.forEach(it => {
      const w = +it.weight || 0, l = +it.length || 0, wd = +it.width || 0, h = +it.height || 0, q = +it.quantity || 1;
      tw += w * q; tv += (l * wd * h / 5000) * q; cbm += (l * wd * h / 1000000) * q;
    });
    const ch = Math.max(tw, tv);
    const airRate = form.shipping_type === "air" ? (form.route === "nigeria-uk" ? 4.5 : 6.5) : 3;
    return { tw, tv: +tv.toFixed(2), cbm: +cbm.toFixed(4), ch: +ch.toFixed(2), cost: +(ch * airRate).toFixed(2) };
  };

  const handleCalc = e => { e.preventDefault(); setResult(calc()); };

  const handleSubmit = async () => {
    if (!form.customer_name || !form.customer_email) return alert("Please check your name and email.");
    setLoading(true);
    const r = result || calc();
    const qn = "CL-" + Math.random().toString(36).substr(2, 8).toUpperCase();
    await CargoQuote.create({ ...form, quote_number: qn, total_weight: r.tw, volumetric_weight: r.tv, chargeable_weight: r.ch, cbm: r.cbm, estimated_cost: r.cost, currency: "£", status: "pending" });
    setQNum(qn); setDone(true); setLoading(false);
  };

  if (done) return (
    <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center", background: "#fff", borderRadius: 20, padding: "60px 40px", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>✅</div>
      <h2 style={{ color: C.navy, fontWeight: 900, fontSize: 24, margin: "0 0 10px" }}>Booking Request Sent!</h2>
      <div style={{ background: C.navy, color: C.green, fontFamily: "monospace", fontWeight: 800, fontSize: 20, padding: "12px 24px", borderRadius: 10, display: "inline-block", margin: "8px 0 14px" }}>{qNum}</div>
      <p style={{ color: "#555", fontSize: 14, marginBottom: 24 }}>We'll contact you within 2 hours to confirm. You can view this quote in the "My Quotes" tab.</p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
        <button onClick={() => { setDone(false); setResult(null); }} style={{ background: C.navy, color: "#fff", padding: "12px 24px", borderRadius: 8, border: "none", fontWeight: 700, cursor: "pointer" }}>New Booking</button>
        <button onClick={onBooked} style={{ background: C.green, color: "#fff", padding: "12px 24px", borderRadius: 8, border: "none", fontWeight: 700, cursor: "pointer" }}>View My Quotes →</button>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 900, margin: "0 auto" }}>
      <div style={{ fontWeight: 900, color: C.navy, fontSize: 20, marginBottom: 20 }}>➕ Request a Booking</div>
      <form onSubmit={handleCalc} style={{ background: "#fff", borderRadius: 18, padding: 32, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
        {/* Route & Method */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
          <div>
            <label style={{ fontWeight: 700, color: C.navy, fontSize: 13, display: "block", marginBottom: 6 }}>Shipping Method</label>
            <select value={form.shipping_type} onChange={e => setForm({ ...form, shipping_type: e.target.value })} style={{ width: "100%", padding: "11px 14px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 14 }}>
              <option value="air">✈️ Air Cargo — {form.route === "nigeria-uk" ? "£4.50/kg" : "£6.50/kg"} (5–7 days)</option>
              <option value="sea">🚢 Sea Cargo — £3/kg (6–8 weeks)</option>
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 700, color: C.navy, fontSize: 13, display: "block", marginBottom: 6 }}>Route</label>
            <select value={form.route} onChange={e => setForm({ ...form, route: e.target.value })} style={{ width: "100%", padding: "11px 14px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 14 }}>
              <option value="uk-nigeria">🇬🇧 UK → 🇳🇬 Nigeria</option>
              <option value="nigeria-uk">🇳🇬 Nigeria → 🇬🇧 UK</option>
            </select>
          </div>
        </div>

        {/* Contact info */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 24 }}>
          {[["customer_name", "Full Name", "text"], ["customer_email", "Email", "email"], ["customer_phone", "Phone / WhatsApp", "tel"], ["pickup_address", "Pickup Address (UK)", "text"]].map(([f, l, t]) => (
            <div key={f}>
              <label style={{ fontWeight: 700, color: C.navy, fontSize: 12, display: "block", marginBottom: 6 }}>{l}</label>
              <input type={t} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })}
                style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 13, boxSizing: "border-box" }} />
            </div>
          ))}
          <div style={{ gridColumn: "1/-1" }}>
            <label style={{ fontWeight: 700, color: C.navy, fontSize: 12, display: "block", marginBottom: 6 }}>Delivery Address (Nigeria)</label>
            <input value={form.delivery_address} onChange={e => setForm({ ...form, delivery_address: e.target.value })}
              style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 13, boxSizing: "border-box" }} />
          </div>
        </div>

        {/* Items */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontWeight: 800, color: C.navy, fontSize: 15 }}>📦 Cargo Items</div>
            <button type="button" onClick={addItem} style={{ background: C.green, color: "#fff", border: "none", padding: "7px 14px", borderRadius: 7, cursor: "pointer", fontWeight: 700, fontSize: 13 }}>+ Add Item</button>
          </div>
          {form.items.map((it, idx) => (
            <div key={idx} style={{ background: C.gray, borderRadius: 10, padding: "16px 18px", marginBottom: 10, position: "relative" }}>
              {form.items.length > 1 && <button type="button" onClick={() => rmItem(idx)} style={{ position: "absolute", top: 8, right: 10, background: "#fee2e2", color: "#c00", border: "none", borderRadius: 5, padding: "2px 8px", cursor: "pointer", fontSize: 12 }}>✕</button>}
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 12, marginBottom: 10 }}>
                {[["description", "Description", "text"], ["weight", "Weight (kg)", "number"], ["quantity", "Quantity", "number"]].map(([f, l, t]) => (
                  <div key={f}>
                    <label style={{ fontSize: 11, color: "#777", display: "block", marginBottom: 4 }}>{l}</label>
                    <input type={t} min="0" value={it[f]} onChange={e => upd(idx, f, e.target.value)} placeholder={l}
                      style={{ width: "100%", padding: "9px 11px", borderRadius: 6, border: "1px solid #ddd", fontSize: 13, boxSizing: "border-box" }} />
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                {["length", "width", "height"].map(d => (
                  <div key={d}>
                    <label style={{ fontSize: 11, color: "#777", display: "block", marginBottom: 4 }}>{d.charAt(0).toUpperCase() + d.slice(1)} (cm)</label>
                    <input type="number" min="0" value={it[d]} onChange={e => upd(idx, d, e.target.value)} placeholder="0"
                      style={{ width: "100%", padding: "9px 11px", borderRadius: 6, border: "1px solid #ddd", fontSize: 13, boxSizing: "border-box" }} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 20 }}>
          <label style={{ fontWeight: 700, color: C.navy, fontSize: 12, display: "block", marginBottom: 6 }}>Additional Notes</label>
          <textarea rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
            style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 13, resize: "vertical", boxSizing: "border-box" }} />
        </div>

        <button type="submit" style={{ width: "100%", background: C.navy, color: "#fff", padding: 15, borderRadius: 10, border: "none", fontWeight: 800, fontSize: 15, cursor: "pointer", marginBottom: 16 }}>
          🧮 Calculate Freight Cost
        </button>

        {result && (
          <div style={{ background: `linear-gradient(135deg,${C.navy},#243A6E)`, borderRadius: 14, padding: 28, color: "#fff" }}>
            <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 16 }}>📊 Your Estimate</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 12, marginBottom: 16 }}>
              {[["Actual Weight", `${result.tw} kg`], ["Volumetric", `${result.tv} kg`], ["Chargeable", `${result.ch} kg`], ["CBM", `${result.cbm} m³`]].map(([l, v]) => (
                <div key={l} style={{ background: "rgba(255,255,255,0.1)", borderRadius: 8, padding: "10px 12px", textAlign: "center" }}>
                  <div style={{ fontSize: 10, color: "#aac0e8", marginBottom: 3 }}>{l}</div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ background: C.green, borderRadius: 10, padding: "16px 20px", textAlign: "center", marginBottom: 20 }}>
              <div style={{ fontSize: 13, opacity: 0.9 }}>Estimated Cost</div>
              <div style={{ fontSize: 40, fontWeight: 900 }}>£{result.cost.toLocaleString()}</div>
            </div>
            <button type="button" onClick={handleSubmit} disabled={loading}
              style={{ width: "100%", background: C.green, color: "#fff", padding: 14, borderRadius: 10, border: "none", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
              {loading ? "Submitting..." : "✅ Submit Booking Request"}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}