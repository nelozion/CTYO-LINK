'use client';

import { useState, useEffect } from "react";
import { CargoContact } from "@/api/entities";

const C = { navy: "#1B2E5E", green: "#3DAF4B", blue: "#5BB8D4", gray: "#F0F4F8" };
const STATUS_COLORS = { new: "#E74C3C", read: "#E67E22", replied: "#27AE60" };
const fmtDate = d => d ? new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "—";

export default function MessagesTab({ user }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!user) return;
    CargoContact.filter({ created_by: user.email }, "-created_date").then(r => {
      setMessages(r || []);
      setLoading(false);
    });
  }, [user]);

  const send = async e => {
    e.preventDefault();
    if (!form.subject || !form.message) return;
    setSending(true);
    await CargoContact.create({ name: user.full_name, email: user.email, phone: user.phone || "", subject: form.subject, message: form.message, status: "new" });
    setForm({ subject: "", message: "" });
    setSent(true);
    setSending(false);
    // Refresh
    CargoContact.filter({ created_by: user.email }, "-created_date").then(r => setMessages(r || []));
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "start" }}>
      {/* Send new message */}
      <div style={{ background: "#fff", borderRadius: 14, padding: 26, boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
        <div style={{ fontWeight: 900, color: C.navy, fontSize: 16, marginBottom: 18 }}>✉️ Send a Message</div>
        {sent && <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: 8, padding: "10px 14px", color: "#166534", fontSize: 13, marginBottom: 14, fontWeight: 600 }}>✅ Message sent! We'll reply shortly.</div>}
        <form onSubmit={send}>
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontWeight: 700, color: C.navy, fontSize: 12, display: "block", marginBottom: 6 }}>Subject</label>
            <input required value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="e.g. Question about my shipment"
              style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 13, boxSizing: "border-box" }} />
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ fontWeight: 700, color: C.navy, fontSize: 12, display: "block", marginBottom: 6 }}>Message</label>
            <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Type your message here..."
              style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 13, resize: "vertical", boxSizing: "border-box" }} />
          </div>
          <button type="submit" disabled={sending} style={{ width: "100%", background: C.navy, color: "#fff", padding: 12, borderRadius: 8, border: "none", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
            {sending ? "Sending..." : "📨 Send Message"}
          </button>
        </form>
      </div>

      {/* Message history */}
      <div>
        <div style={{ fontWeight: 900, color: C.navy, fontSize: 16, marginBottom: 16 }}>💬 Message History</div>
        {loading ? <div style={{ color: "#888", fontSize: 13 }}>Loading...</div> :
          messages.length === 0 ? (
            <div style={{ background: "#fff", borderRadius: 12, padding: 40, textAlign: "center", color: "#bbb" }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>💬</div>
              <div style={{ fontWeight: 700, color: C.navy }}>No messages yet</div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {messages.map(m => (
                <div key={m.id} style={{ background: "#fff", borderRadius: 12, padding: "14px 18px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", border: "1px solid #e8eef5" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                    <div style={{ fontWeight: 700, color: C.navy, fontSize: 14 }}>{m.subject}</div>
                    <div style={{ display: "flex", gap: 6, alignItems: "center", flexShrink: 0 }}>
                      <span style={{ background: STATUS_COLORS[m.status] || "#999", color: "#fff", padding: "2px 10px", borderRadius: 10, fontSize: 10, fontWeight: 700, textTransform: "capitalize" }}>{m.status || "new"}</span>
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: "#555", marginBottom: 6 }}>{m.message}</div>
                  <div style={{ fontSize: 11, color: "#bbb" }}>{fmtDate(m.created_date)}</div>
                </div>
              ))}
            </div>
          )
        }
      </div>
    </div>
  );
}