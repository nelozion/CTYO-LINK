'use client';

import { useState, useEffect } from "react";
import { CargoContact } from "@/api/entities";

const C = { navy: "#1B2E5E", green: "#3DAF4B", blue: "#5BB8D4", gray: "#F0F4F8" };
const SC = { new: "#E74C3C", read: "#E67E22", replied: "#27AE60" };
const fmtDateTime = d => d ? new Date(d).toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";

export default function MessagesSection() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [reply, setReply] = useState("");
  const [filter, setFilter] = useState("all");

  const load = () => CargoContact.list("-created_date", 200).then(r => { setMessages(r || []); setLoading(false); });
  useEffect(load, []);

  const markRead = async id => {
    await CargoContact.update(id, { status: "read" });
    load();
  };

  const markStatus = async (id, status) => {
    await CargoContact.update(id, { status });
    load();
    if (selected?.id === id) setSelected({ ...selected, status });
  };

  const openMessage = async msg => {
    setSelected(msg);
    setReply("");
    if (msg.status === "new") await markRead(msg.id);
  };

  const sendReply = (method) => {
    if (!reply.trim() || !selected) return;
    if (method === "email") {
      const subj = encodeURIComponent(`Re: ${selected.subject || "Your Enquiry"} — Cyto-Link Ltd.`);
      const body = encodeURIComponent(reply + "\n\nBest regards,\nCyto-Link Ltd.\n📱 +44 7397 147412\n📧 info@cyto-link.uk");
      window.open(`mailto:${selected.email}?subject=${subj}&body=${body}`);
    } else {
      const phone = selected.phone?.replace(/\D/g, "");
      if (!phone) return alert("No phone number for this contact.");
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(reply)}`, "_blank");
    }
    markStatus(selected.id, "replied");
    setReply("");
  };

  const deleteMsg = async id => {
    if (!confirm("Delete this message?")) return;
    await CargoContact.delete(id);
    setSelected(null);
    load();
  };

  const filtered = filter === "all" ? messages : messages.filter(m => m.status === filter);
  const newCount = messages.filter(m => m.status === "new").length;

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontWeight: 900, color: C.navy, fontSize: 22 }}>
          💬 Messages {newCount > 0 && <span style={{ background: "#E74C3C", color: "#fff", borderRadius: 12, padding: "2px 10px", fontSize: 13, marginLeft: 8 }}>{newCount} new</span>}
        </div>
        <div style={{ color: "#888", fontSize: 13 }}>{messages.length} total messages</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 20, alignItems: "start" }}>
        {/* Message List */}
        <div>
          <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap" }}>
            {[["all", "All"], ["new", "New"], ["read", "Read"], ["replied", "Replied"]].map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)} style={{ padding: "5px 12px", borderRadius: 16, border: `2px solid ${filter === k ? C.navy : "#e0e8f0"}`, background: filter === k ? C.navy : "#fff", color: filter === k ? "#fff" : C.navy, fontWeight: 700, fontSize: 11, cursor: "pointer" }}>
                {l} ({k === "all" ? messages.length : messages.filter(m => m.status === k).length})
              </button>
            ))}
          </div>
          <div style={{ maxHeight: "70vh", overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
            {loading ? <div style={{ textAlign: "center", padding: 30, color: "#888" }}>Loading...</div> :
              filtered.map(m => (
                <div key={m.id} onClick={() => openMessage(m)} style={{
                  background: selected?.id === m.id ? C.navy : "#fff",
                  color: selected?.id === m.id ? "#fff" : "inherit",
                  borderRadius: 10, padding: "12px 16px", cursor: "pointer",
                  border: `2px solid ${selected?.id === m.id ? C.navy : "#e8eef5"}`,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.04)"
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{m.name}</div>
                    <span style={{ background: SC[m.status || "new"], color: "#fff", padding: "2px 8px", borderRadius: 8, fontSize: 10, fontWeight: 700 }}>{m.status || "new"}</span>
                  </div>
                  <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 3 }}>{m.subject}</div>
                  <div style={{ fontSize: 11, opacity: 0.6 }}>{fmtDateTime(m.created_date)}</div>
                </div>
              ))
            }
            {!loading && filtered.length === 0 && <div style={{ textAlign: "center", padding: 30, color: "#bbb" }}>No messages.</div>}
          </div>
        </div>

        {/* Message Detail */}
        {selected ? (
          <div style={{ background: "#fff", borderRadius: 14, padding: 28, boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
              <div>
                <div style={{ fontWeight: 900, color: C.navy, fontSize: 18 }}>{selected.name}</div>
                <div style={{ fontSize: 13, color: "#888", marginTop: 3 }}>{selected.email} {selected.phone && `· ${selected.phone}`}</div>
                <div style={{ fontSize: 12, color: "#999", marginTop: 2 }}>{fmtDateTime(selected.created_date)}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <select value={selected.status || "new"} onChange={e => markStatus(selected.id, e.target.value)}
                  style={{ padding: "7px 10px", borderRadius: 7, border: "1px solid #d0dce8", fontSize: 12, cursor: "pointer" }}>
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                </select>
                <button onClick={() => deleteMsg(selected.id)} style={{ background: "#fee2e2", color: "#c00", border: "none", padding: "7px 12px", borderRadius: 7, cursor: "pointer", fontWeight: 700, fontSize: 12 }}>🗑️</button>
              </div>
            </div>

            {selected.subject && (
              <div style={{ fontWeight: 700, color: C.navy, fontSize: 15, marginBottom: 10 }}>Subject: {selected.subject}</div>
            )}
            <div style={{ background: C.gray, borderRadius: 10, padding: "16px 20px", fontSize: 14, color: "#444", lineHeight: 1.7, marginBottom: 24 }}>
              {selected.message}
            </div>

            <div style={{ fontWeight: 700, color: C.navy, fontSize: 14, marginBottom: 10 }}>✉️ Reply</div>
            <textarea rows={5} value={reply} onChange={e => setReply(e.target.value)}
              placeholder="Type your reply here..."
              style={{ width: "100%", padding: "12px 14px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 14, resize: "vertical", boxSizing: "border-box", marginBottom: 12 }} />
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => sendReply("email")} style={{ background: C.blue, color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>📧 Reply by Email</button>
              <button onClick={() => sendReply("whatsapp")} style={{ background: "#25D366", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>💬 Reply on WhatsApp</button>
            </div>
          </div>
        ) : (
          <div style={{ background: "#fff", borderRadius: 14, padding: 60, textAlign: "center", color: "#bbb" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>💬</div>
            <div style={{ fontWeight: 700, color: C.navy, fontSize: 15 }}>Select a message to view</div>
          </div>
        )}
      </div>
    </div>
  );
}