'use client';

import { useState, useEffect } from "react";
import { CargoQuote } from "@/api/entities";

const C = { navy: "#1B2E5E", green: "#3DAF4B", blue: "#5BB8D4", gray: "#F0F4F8" };
const SC = { pending: "#E67E22", confirmed: "#3DAF4B", cancelled: "#E74C3C" };
const fmtDate = d => d ? new Date(d).toLocaleDateString("en-GB") : "—";

const emptyForm = {
  route: "uk-nigeria", shipping_type: "air",
  customer_name: "", customer_email: "", customer_phone: "",
  pickup_address: "", delivery_address: "", notes: "",
  items: [{ description: "", length: "", width: "", height: "", quantity: 1, weight: "" }],
};

export default function QuotesSection() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState("all");

  const load = () => {
    CargoQuote.list("-created_date", 100).then(r => { setQuotes(r || []); setLoading(false); });
  };
  useEffect(load, []);

  const addItem = () => setForm({ ...form, items: [...form.items, { description: "", length: "", width: "", height: "", quantity: 1, weight: "" }] });
  const rmItem = i => setForm({ ...form, items: form.items.filter((_, x) => x !== i) });
  const updItem = (i, f, v) => { const its = [...form.items]; its[i] = { ...its[i], [f]: v }; setForm({ ...form, items: its }); };

  const calcCost = () => {
    let tw = 0, tv = 0;
    form.items.forEach(it => {
      const w = +it.weight || 0, l = +it.length || 0, wd = +it.width || 0, h = +it.height || 0, q = +it.quantity || 1;
      tw += w * q; tv += (l * wd * h / 5000) * q;
    });
    const ch = Math.max(tw, tv);
    const airRate = form.shipping_type === "air" ? (form.route === "nigeria-uk" ? 4.5 : 6.5) : 3;
    return { tw, ch: +ch.toFixed(2), cost: +(ch * airRate).toFixed(2) };
  };

  const submit = async e => {
    e.preventDefault();
    setSaving(true);
    const r = calcCost();
    const qn = "CL-" + Math.random().toString(36).substr(2, 8).toUpperCase();
    await CargoQuote.create({ ...form, quote_number: qn, chargeable_weight: r.ch, total_weight: r.tw, estimated_cost: r.cost, currency: "£", status: "pending" });
    setForm(emptyForm); setShowForm(false); load();
    setSaving(false);
  };

  const updateStatus = async (id, status) => {
    await CargoQuote.update(id, { status });
    load();
  };

  const deleteQuote = async id => {
    if (!confirm("Delete this quote?")) return;
    await CargoQuote.delete(id);
    load();
  };

  const filtered = filter === "all" ? quotes : quotes.filter(q => q.status === filter);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div>
          <div style={{ fontWeight: 900, color: C.navy, fontSize: 22 }}>📋 Quote Management</div>
          <div style={{ color: "#888", fontSize: 13 }}>{quotes.length} total quotes</div>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={{ background: C.navy, color: "#fff", border: "none", padding: "11px 22px", borderRadius: 8, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
          {showForm ? "✕ Cancel" : "➕ Create New Quote"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={submit} style={{ background: "#fff", borderRadius: 16, padding: 28, marginBottom: 24, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
          <div style={{ fontWeight: 800, color: C.navy, fontSize: 16, marginBottom: 20 }}>Create New Quote</div>

          {/* Shipping Options */}
          <div style={{ fontWeight: 700, color: C.navy, fontSize: 14, marginBottom: 12, paddingBottom: 8, borderBottom: "2px solid " + C.gray }}>🚢 Shipping Options</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
            <div>
              <label style={{ fontWeight: 600, fontSize: 12, color: "#555", display: "block", marginBottom: 5 }}>Route</label>
              <select value={form.route} onChange={e => setForm({ ...form, route: e.target.value })} style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 14 }}>
                <option value="uk-nigeria">🇬🇧 UK → 🇳🇬 Nigeria</option>
                <option value="nigeria-uk">🇳🇬 Nigeria → 🇬🇧 UK</option>
              </select>
            </div>
            <div>
              <label style={{ fontWeight: 600, fontSize: 12, color: "#555", display: "block", marginBottom: 5 }}>Shipping Type</label>
              <select value={form.shipping_type} onChange={e => setForm({ ...form, shipping_type: e.target.value })} style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 14 }}>
                <option value="air">✈️ Air Cargo (5–7 days) — {form.route === "nigeria-uk" ? "£4.50/kg" : "£6.50/kg"}</option>
                <option value="sea">🚢 Sea Cargo (6–8 weeks) — £3/kg</option>
              </select>
            </div>
          </div>

          {/* Package Details */}
          <div style={{ fontWeight: 700, color: C.navy, fontSize: 14, marginBottom: 12, paddingBottom: 8, borderBottom: "2px solid " + C.gray }}>📦 Package Details</div>
          {form.items.map((it, idx) => (
            <div key={idx} style={{ background: C.gray, borderRadius: 10, padding: "16px", marginBottom: 10, position: "relative" }}>
              <div style={{ fontWeight: 700, color: C.navy, fontSize: 13, marginBottom: 10 }}>Item {idx + 1}</div>
              {form.items.length > 1 && (
                <button type="button" onClick={() => rmItem(idx)} style={{ position: "absolute", top: 12, right: 12, background: "#fee2e2", color: "#c00", border: "none", borderRadius: 6, padding: "3px 9px", cursor: "pointer", fontSize: 12 }}>✕</button>
              )}
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 10, marginBottom: 10 }}>
                {[["description", "Description of Goods", "text"], ["weight", "Weight (kg)", "number"], ["quantity", "Quantity", "number"]].map(([f, l, t]) => (
                  <div key={f}>
                    <label style={{ fontSize: 11, color: "#777", display: "block", marginBottom: 3 }}>{l}</label>
                    <input type={t} min="0" value={it[f]} onChange={e => updItem(idx, f, e.target.value)} placeholder={l}
                      style={{ width: "100%", padding: "9px 11px", borderRadius: 6, border: "1px solid #ddd", fontSize: 13, boxSizing: "border-box" }} />
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                {["length", "width", "height"].map(d => (
                  <div key={d}>
                    <label style={{ fontSize: 11, color: "#777", display: "block", marginBottom: 3 }}>{d.charAt(0).toUpperCase() + d.slice(1)} (cm)</label>
                    <input type="number" min="0" value={it[d]} onChange={e => updItem(idx, d, e.target.value)} placeholder="0"
                      style={{ width: "100%", padding: "9px 11px", borderRadius: 6, border: "1px solid #ddd", fontSize: 13, boxSizing: "border-box" }} />
                  </div>
                ))}
              </div>
            </div>
          ))}
          <button type="button" onClick={addItem} style={{ background: C.green, color: "#fff", border: "none", padding: "8px 16px", borderRadius: 7, cursor: "pointer", fontWeight: 700, fontSize: 13, marginBottom: 20 }}>+ Add Item</button>

          {/* Contact & Delivery */}
          <div style={{ fontWeight: 700, color: C.navy, fontSize: 14, marginBottom: 12, paddingBottom: 8, borderBottom: "2px solid " + C.gray }}>📞 Contact & Delivery Details</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
            {[["customer_name", "Customer Full Name", "text"], ["customer_email", "Email Address", "email"], ["customer_phone", "Phone / WhatsApp", "tel"]].map(([f, l, t]) => (
              <div key={f}>
                <label style={{ fontWeight: 600, fontSize: 12, color: "#555", display: "block", marginBottom: 5 }}>{l}</label>
                <input type={t} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} placeholder={l}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 13, boxSizing: "border-box" }} />
              </div>
            ))}
            <div>
              <label style={{ fontWeight: 600, fontSize: 12, color: "#555", display: "block", marginBottom: 5 }}>Pick-up Address</label>
              <input value={form.pickup_address} onChange={e => setForm({ ...form, pickup_address: e.target.value })}
                style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 13, boxSizing: "border-box" }} />
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <label style={{ fontWeight: 600, fontSize: 12, color: "#555", display: "block", marginBottom: 5 }}>Delivery Address</label>
              <input value={form.delivery_address} onChange={e => setForm({ ...form, delivery_address: e.target.value })}
                style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 13, boxSizing: "border-box" }} />
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <label style={{ fontWeight: 600, fontSize: 12, color: "#555", display: "block", marginBottom: 5 }}>Additional Notes</label>
              <textarea rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
                style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 13, resize: "vertical", boxSizing: "border-box" }} />
            </div>
          </div>
          <button type="submit" disabled={saving} style={{ background: C.navy, color: "#fff", border: "none", padding: "13px 32px", borderRadius: 9, fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
            {saving ? "Creating..." : "✅ Create Quote"}
          </button>
        </form>
      )}

      {/* Filter */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {[["all", "All"], ["pending", "Pending"], ["confirmed", "Confirmed"], ["cancelled", "Cancelled"]].map(([k, l]) => (
          <button key={k} onClick={() => setFilter(k)} style={{ padding: "7px 16px", borderRadius: 20, border: `2px solid ${filter === k ? C.navy : "#e0e8f0"}`, background: filter === k ? C.navy : "#fff", color: filter === k ? "#fff" : C.navy, fontWeight: 700, fontSize: 12, cursor: "pointer" }}>
            {l} ({k === "all" ? quotes.length : quotes.filter(q => q.status === k).length})
          </button>
        ))}
      </div>

      {loading ? <div style={{ textAlign: "center", padding: 40, color: "#888" }}>Loading...</div> : (
        <div style={{ display: "grid", gap: 10 }}>
          {filtered.map(q => (
            <div key={q.id} style={{ background: "#fff", borderRadius: 12, padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", border: "1px solid #e8eef5", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div style={{ flex: 1, minWidth: 180 }}>
                <div style={{ fontWeight: 800, color: C.navy, fontSize: 15 }}>{q.customer_name}</div>
                <div style={{ fontSize: 12, color: "#999" }}>{q.quote_number} · {fmtDate(q.created_date)}</div>
                <div style={{ fontSize: 12, color: "#666", marginTop: 3 }}>{q.route?.replace("uk", "🇬🇧 UK").replace("nigeria", "🇳🇬 Nigeria").replace("-", " → ")} · {q.shipping_type === "air" ? "✈️ Air" : "🚢 Sea"}</div>
              </div>
              <div style={{ fontWeight: 900, color: C.green, fontSize: 18 }}>£{q.estimated_cost}</div>
              <span style={{ background: SC[q.status] || "#999", color: "#fff", padding: "4px 12px", borderRadius: 12, fontSize: 11, fontWeight: 700 }}>{q.status}</span>
              <div style={{ display: "flex", gap: 6 }}>
                <select value={q.status} onChange={e => updateStatus(q.id, e.target.value)} style={{ padding: "7px 10px", borderRadius: 7, border: "1px solid #d0dce8", fontSize: 12, cursor: "pointer" }}>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <button onClick={() => deleteQuote(q.id)} style={{ background: "#fee2e2", color: "#c00", border: "none", padding: "7px 12px", borderRadius: 7, cursor: "pointer", fontSize: 12, fontWeight: 700 }}>🗑️</button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <div style={{ textAlign: "center", padding: 40, color: "#bbb", background: "#fff", borderRadius: 12 }}>No quotes found.</div>}
        </div>
      )}
    </div>
  );
}