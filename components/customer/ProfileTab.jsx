'use client';

import { useState } from "react";
import { base44 } from "@/api/base44Client";

const C = { navy: "#1B2E5E", green: "#3DAF4B", blue: "#5BB8D4", gray: "#F0F4F8" };

export default function ProfileTab({ user, onUpdated }) {
  const [form, setForm] = useState({
    phone: user?.phone || "",
    address: user?.address || "",
    preferred_route: user?.preferred_route || "uk-nigeria",
    preferred_shipping: user?.preferred_shipping || "air",
    emergency_contact: user?.emergency_contact || "",
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const save = async e => {
    e.preventDefault();
    setSaving(true);
    const updated = await base44.auth.updateMe(form);
    onUpdated({ ...user, ...form });
    setSaved(true);
    setSaving(false);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      <div style={{ fontWeight: 900, color: C.navy, fontSize: 20, marginBottom: 6 }}>👤 My Profile</div>
      <div style={{ fontSize: 13, color: "#888", marginBottom: 24 }}>Keep your contact details up to date for faster future bookings.</div>

      {/* Read-only account info */}
      <div style={{ background: `linear-gradient(135deg,${C.navy},#243A6E)`, borderRadius: 14, padding: "20px 24px", color: "#fff", marginBottom: 24 }}>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ background: C.green, width: 56, height: 56, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 900, flexShrink: 0 }}>
            {user?.full_name?.charAt(0) || "?"}
          </div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 18 }}>{user?.full_name}</div>
            <div style={{ color: "#8aa4cc", fontSize: 13 }}>{user?.email}</div>
            <div style={{ color: "#8aa4cc", fontSize: 11, marginTop: 3 }}>Account registered · {user?.role || "user"}</div>
          </div>
        </div>
      </div>

      <form onSubmit={save} style={{ background: "#fff", borderRadius: 14, padding: 28, boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
        {saved && <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: 8, padding: "10px 14px", color: "#166534", fontSize: 13, marginBottom: 20, fontWeight: 600 }}>✅ Profile updated successfully!</div>}

        <div style={{ fontWeight: 800, color: C.navy, fontSize: 14, marginBottom: 16 }}>Contact Details</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
          <div>
            <label style={{ fontWeight: 700, color: C.navy, fontSize: 12, display: "block", marginBottom: 6 }}>Phone / WhatsApp</label>
            <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+44 7000 000000"
              style={{ width: "100%", padding: "11px 14px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 14, boxSizing: "border-box" }} />
          </div>
          <div>
            <label style={{ fontWeight: 700, color: C.navy, fontSize: 12, display: "block", marginBottom: 6 }}>Emergency Contact</label>
            <input type="text" value={form.emergency_contact} onChange={e => setForm({ ...form, emergency_contact: e.target.value })} placeholder="Name & phone"
              style={{ width: "100%", padding: "11px 14px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 14, boxSizing: "border-box" }} />
          </div>
          <div style={{ gridColumn: "1/-1" }}>
            <label style={{ fontWeight: 700, color: C.navy, fontSize: 12, display: "block", marginBottom: 6 }}>Default UK Address</label>
            <input type="text" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="Your UK collection address"
              style={{ width: "100%", padding: "11px 14px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 14, boxSizing: "border-box" }} />
          </div>
        </div>

        <div style={{ fontWeight: 800, color: C.navy, fontSize: 14, marginBottom: 16 }}>Booking Preferences</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
          <div>
            <label style={{ fontWeight: 700, color: C.navy, fontSize: 12, display: "block", marginBottom: 6 }}>Preferred Route</label>
            <select value={form.preferred_route} onChange={e => setForm({ ...form, preferred_route: e.target.value })} style={{ width: "100%", padding: "11px 14px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 14 }}>
              <option value="uk-nigeria">🇬🇧 UK → 🇳🇬 Nigeria</option>
              <option value="nigeria-uk">🇳🇬 Nigeria → 🇬🇧 UK</option>
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 700, color: C.navy, fontSize: 12, display: "block", marginBottom: 6 }}>Preferred Shipping Method</label>
            <select value={form.preferred_shipping} onChange={e => setForm({ ...form, preferred_shipping: e.target.value })} style={{ width: "100%", padding: "11px 14px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 14 }}>
              <option value="air">✈️ Air Cargo</option>
              <option value="sea">🚢 Sea Cargo</option>
            </select>
          </div>
        </div>

        <button type="submit" disabled={saving} style={{ width: "100%", background: C.navy, color: "#fff", padding: 14, borderRadius: 10, border: "none", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
          {saving ? "Saving..." : "💾 Save Profile"}
        </button>
      </form>
    </div>
  );
}