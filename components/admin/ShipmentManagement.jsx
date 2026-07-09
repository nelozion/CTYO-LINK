'use client';

import { useState, useEffect } from "react";
import { CargoShipment } from "@/api/entities";
import { sendShipmentNotification } from "@/functions/sendShipmentNotification";

const C = { navy: "#1B2E5E", green: "#3DAF4B", blue: "#5BB8D4", gray: "#F0F4F8" };
const STATUS_STEPS = ["booked", "collected", "in-transit", "customs", "out-for-delivery", "delivered"];
const STATUS_LABELS = { booked: "Booked", collected: "Collected", "in-transit": "In Transit", customs: "Customs", "out-for-delivery": "Out for Delivery", delivered: "Delivered", cancelled: "Cancelled" };
const SC = { booked: "#607D8B", collected: "#5BB8D4", "in-transit": "#3DAF4B", customs: "#9B59B6", "out-for-delivery": "#E67E22", delivered: "#27AE60", cancelled: "#E74C3C" };
const fmtDate = d => d ? new Date(d).toLocaleDateString("en-GB") : "—";

const emptyForm = {
  customer_name: "", customer_phone: "", customer_email: "",
  route: "uk-nigeria", shipping_type: "air", status: "booked",
  goods_origin: "", destination: "", weight: "", estimated_cost: "",
  estimated_delivery: "", notes: "", description: "",
};

export default function ShipmentManagement() {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState("all");
  const [editId, setEditId] = useState(null);
  const [notifying, setNotifying] = useState(null);
  const [notified, setNotified] = useState({});

  const sendNotification = async (s) => {
    if (!s.customer_email) return alert("No customer email on file for this shipment.");
    setNotifying(s.id);
    const res = await sendShipmentNotification({ shipmentId: s.id });
    if (res.data?.success) {
      setNotified(prev => ({ ...prev, [s.id]: true }));
      setTimeout(() => setNotified(prev => ({ ...prev, [s.id]: false })), 4000);
    } else {
      alert(res.data?.error || "Failed to send notification.");
    }
    setNotifying(null);
  };

  const load = () => CargoShipment.list("-created_date", 200).then(r => { setShipments(r || []); setLoading(false); });
  useEffect(load, []);

  const genTracking = () => "CL-" + Math.random().toString(36).substr(2, 8).toUpperCase();

  const submit = async () => {
    if (!form.customer_name) return alert("Customer name is required.");
    setSaving(true);
    if (editId) {
      await CargoShipment.update(editId, { ...form, weight: +form.weight, estimated_cost: +form.estimated_cost });
    } else {
      const tn = genTracking();
      await CargoShipment.create({
        ...form, tracking_number: tn, currency: "£",
        weight: +form.weight, estimated_cost: +form.estimated_cost,
        status_updates: [{ date: new Date().toISOString(), note: "Shipment created by admin", status: form.status }]
      });
    }
    setForm(emptyForm); setShowForm(false); setEditId(null); load();
    setSaving(false);
  };

  const startEdit = s => {
    setForm({
      customer_name: s.customer_name || "", customer_phone: s.customer_phone || "",
      customer_email: s.customer_email || "", route: s.route || "uk-nigeria",
      shipping_type: s.shipping_type || "air", status: s.status || "booked",
      goods_origin: s.goods_origin || "", destination: s.destination || "",
      weight: s.weight || "", estimated_cost: s.estimated_cost || "",
      estimated_delivery: s.estimated_delivery || "", notes: s.notes || "",
      description: s.description || "",
    });
    setEditId(s.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteShipment = async id => {
    if (!confirm("Delete this shipment?")) return;
    await CargoShipment.delete(id);
    load();
  };

  const filtered = filter === "all" ? shipments : shipments.filter(s => s.status === filter);

  const FILTER_TABS = [
    { k: "all", label: "All", count: shipments.length },
    ...STATUS_STEPS.map(s => ({ k: s, label: STATUS_LABELS[s], count: shipments.filter(x => x.status === s).length })),
    { k: "cancelled", label: "Cancelled", count: shipments.filter(x => x.status === "cancelled").length },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div>
          <div style={{ fontWeight: 900, color: C.navy, fontSize: 22 }}>🚢 Shipment Management</div>
          <div style={{ color: "#888", fontSize: 13 }}>{shipments.length} total shipments</div>
        </div>
        <button onClick={() => { setShowForm(!showForm); setEditId(null); setForm(emptyForm); }} style={{ background: C.navy, color: "#fff", border: "none", padding: "11px 22px", borderRadius: 8, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
          {showForm ? "✕ Cancel" : "➕ Create New Shipment"}
        </button>
      </div>

      {showForm && (
        <div style={{ background: "#fff", borderRadius: 16, padding: 28, marginBottom: 24, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
          <div style={{ fontWeight: 800, color: C.navy, fontSize: 16, marginBottom: 20 }}>{editId ? "✏️ Edit Shipment" : "➕ Create New Shipment"}</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
            {[
              ["customer_name", "Customer Full Name", "text"],
              ["customer_phone", "Customer Phone Number", "tel"],
              ["customer_email", "Customer Email", "email"],
              ["goods_origin", "Goods Origin", "text"],
              ["destination", "Destination", "text"],
              ["weight", "Weight (kg)", "number"],
              ["estimated_cost", "Estimated Cost (£)", "number"],
              ["estimated_delivery", "Est. Delivery Date", "date"],
            ].map(([f, l, t]) => (
              <div key={f}>
                <label style={{ fontWeight: 600, fontSize: 12, color: "#555", display: "block", marginBottom: 5 }}>{l}</label>
                <input type={t} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 13, boxSizing: "border-box" }} />
              </div>
            ))}
            <div>
              <label style={{ fontWeight: 600, fontSize: 12, color: "#555", display: "block", marginBottom: 5 }}>Route</label>
              <select value={form.route} onChange={e => setForm({ ...form, route: e.target.value })} style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 14 }}>
                <option value="uk-nigeria">🇬🇧 UK → 🇳🇬 Nigeria</option>
                <option value="nigeria-uk">🇳🇬 Nigeria → 🇬🇧 UK</option>
              </select>
            </div>
            <div>
              <label style={{ fontWeight: 600, fontSize: 12, color: "#555", display: "block", marginBottom: 5 }}>Shipment Type</label>
              <select value={form.shipping_type} onChange={e => setForm({ ...form, shipping_type: e.target.value })} style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 14 }}>
                <option value="air">✈️ Air Cargo</option>
                <option value="sea">🚢 Sea Cargo</option>
              </select>
            </div>
            <div>
              <label style={{ fontWeight: 600, fontSize: 12, color: "#555", display: "block", marginBottom: 5 }}>Shipment Status</label>
              <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 14 }}>
                {[...STATUS_STEPS, "cancelled"].map(s => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontWeight: 600, fontSize: 12, color: "#555", display: "block", marginBottom: 5 }}>Description of Goods</label>
              <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 13, boxSizing: "border-box" }} />
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <label style={{ fontWeight: 600, fontSize: 12, color: "#555", display: "block", marginBottom: 5 }}>Notes</label>
              <textarea rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
                style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 13, resize: "vertical", boxSizing: "border-box" }} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={submit} disabled={saving} style={{ background: C.navy, color: "#fff", border: "none", padding: "13px 32px", borderRadius: 9, fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
              {saving ? "Saving..." : editId ? "💾 Save Changes" : "🚢 Create Shipment"}
            </button>
            <button onClick={() => { setShowForm(false); setEditId(null); setForm(emptyForm); }} style={{ background: C.gray, color: C.navy, border: "none", padding: "13px 24px", borderRadius: 9, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16, overflowX: "auto", paddingBottom: 4, flexWrap: "wrap" }}>
        {FILTER_TABS.map(t => (
          <button key={t.k} onClick={() => setFilter(t.k)} style={{
            padding: "7px 14px", borderRadius: 20, border: `2px solid ${filter === t.k ? (SC[t.k] || C.navy) : "#e0e8f0"}`,
            background: filter === t.k ? (SC[t.k] || C.navy) : "#fff", color: filter === t.k ? "#fff" : C.navy,
            fontWeight: 700, fontSize: 12, cursor: "pointer", whiteSpace: "nowrap"
          }}>
            {t.label} ({t.count})
          </button>
        ))}
      </div>

      {loading ? <div style={{ textAlign: "center", padding: 40, color: "#888" }}>Loading...</div> : (
        <div style={{ display: "grid", gap: 10 }}>
          {filtered.map(s => (
            <div key={s.id} style={{ background: "#fff", borderRadius: 12, padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", border: "1px solid #e8eef5" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontWeight: 800, color: C.navy, fontSize: 15 }}>{s.customer_name}</div>
                  <div style={{ fontFamily: "monospace", color: C.green, fontWeight: 700, fontSize: 14 }}>{s.tracking_number}</div>
                  <div style={{ fontSize: 12, color: "#888", marginTop: 3 }}>{s.route?.replace("uk", "🇬🇧 UK").replace("nigeria", "🇳🇬 Nigeria").replace("-", " → ")} · {s.shipping_type === "air" ? "✈️ Air" : "🚢 Sea"}</div>
                  {s.description && <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>📦 {s.description}</div>}
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 900, color: C.navy, fontSize: 18 }}>£{s.estimated_cost}</div>
                  <div style={{ fontSize: 12, color: "#888" }}>{s.weight} kg · Est: {fmtDate(s.estimated_delivery)}</div>
                  <span style={{ background: SC[s.status] || "#999", color: "#fff", padding: "3px 10px", borderRadius: 10, fontSize: 11, fontWeight: 700 }}>{STATUS_LABELS[s.status] || s.status}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-end" }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => startEdit(s)} style={{ background: C.navy, color: "#fff", border: "none", padding: "7px 14px", borderRadius: 7, cursor: "pointer", fontWeight: 700, fontSize: 12 }}>✏️ Edit</button>
                    <button onClick={() => deleteShipment(s.id)} style={{ background: "#fee2e2", color: "#c00", border: "none", padding: "7px 14px", borderRadius: 7, cursor: "pointer", fontWeight: 700, fontSize: 12 }}>🗑️</button>
                  </div>
                  {["in-transit", "out-for-delivery", "delivered", "collected", "customs"].includes(s.status) && (
                    <button
                      onClick={() => sendNotification(s)}
                      disabled={notifying === s.id}
                      style={{
                        background: notified[s.id] ? "#27AE60" : C.blue,
                        color: "#fff", border: "none", padding: "7px 14px",
                        borderRadius: 7, cursor: "pointer", fontWeight: 700, fontSize: 12,
                        whiteSpace: "nowrap", width: "100%"
                      }}>
                      {notifying === s.id ? "Sending..." : notified[s.id] ? "✅ Sent!" : "📧 Notify Customer"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <div style={{ textAlign: "center", padding: 40, color: "#bbb", background: "#fff", borderRadius: 12 }}>No shipments found.</div>}
        </div>
      )}
    </div>
  );
}