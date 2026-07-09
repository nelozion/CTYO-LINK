'use client';

import { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import ShipmentsTab from "@/components/customer/ShipmentsTab";
import QuotesTab from "@/components/customer/QuotesTab";
import BookingTab from "@/components/customer/BookingTab";
import MessagesTab from "@/components/customer/MessagesTab";
import InvoicesTab from "@/components/customer/InvoicesTab";
import ProfileTab from "@/components/customer/ProfileTab";

const C = { navy: "#1B2E5E", green: "#3DAF4B", blue: "#5BB8D4", gray: "#F0F4F8", dark: "#0D1B3E" };
const LOGO = "https://media.base44.com/images/public/69c09ccee411c2a95fdb9709/7310823eb_dda7d6dd-5088-4990-a625-2e74ae560fa0.jpeg";

const TABS = [
  { k: "shipments", icon: "🚢", label: "My Shipments" },
  { k: "quotes", icon: "📋", label: "My Quotes" },
  { k: "booking", icon: "➕", label: "Request Booking" },
  { k: "messages", icon: "💬", label: "Messages" },
  { k: "invoices", icon: "🧾", label: "Invoices" },
  { k: "profile", icon: "👤", label: "My Profile" },
];

export default function CustomerDashboard() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("shipments");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.auth.isAuthenticated().then(async (authed) => {
      if (!authed) {
        base44.auth.redirectToLogin(window.location.href);
        return;
      }
      const me = await base44.auth.me();
      setUser(me);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: C.gray, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>⏳</div>
          <div style={{ color: C.navy, fontWeight: 700 }}>Loading your dashboard...</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", minHeight: "100vh", background: C.gray }}>
      {/* Header */}
      <div style={{ background: C.dark, boxShadow: "0 2px 12px rgba(0,0,0,0.3)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <a href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <img src={LOGO} alt="Cyto-Link" style={{ height: 40, borderRadius: 6, objectFit: "cover" }} />
            <div>
              <div style={{ color: C.green, fontWeight: 900, fontSize: 14, letterSpacing: 0.5 }}>CYTO-LINK LTD.</div>
              <div style={{ color: C.blue, fontSize: 10 }}>My Dashboard</div>
            </div>
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>{user?.full_name}</div>
              <div style={{ color: "#8aa4cc", fontSize: 11 }}>{user?.email}</div>
            </div>
            <a href="/" style={{ background: "rgba(255,255,255,0.1)", color: "#8aa4cc", padding: "8px 12px", borderRadius: 8, fontSize: 12, fontWeight: 600, textDecoration: "none" }}>
              🌐 Home
            </a>
            <button onClick={() => base44.auth.logout("/")} style={{ background: "rgba(255,255,255,0.08)", border: "none", color: "#8aa4cc", padding: "8px 12px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
              🔒 Logout
            </button>
          </div>
        </div>

        {/* Tab Nav */}
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px", display: "flex", gap: 2, overflowX: "auto" }}>
          {TABS.map(t => (
            <button key={t.k} onClick={() => setTab(t.k)} style={{
              background: tab === t.k ? "rgba(255,255,255,0.15)" : "transparent",
              border: "none", color: tab === t.k ? "#fff" : "#8aa4cc",
              padding: "12px 16px", fontWeight: tab === t.k ? 700 : 500,
              fontSize: 13, cursor: "pointer", whiteSpace: "nowrap",
              borderBottom: tab === t.k ? `2px solid ${C.green}` : "2px solid transparent"
            }}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 20px 80px" }}>
        {tab === "shipments" && <ShipmentsTab user={user} />}
        {tab === "quotes" && <QuotesTab user={user} />}
        {tab === "booking" && <BookingTab user={user} onBooked={() => setTab("quotes")} />}
        {tab === "messages" && <MessagesTab user={user} />}
        {tab === "invoices" && <InvoicesTab user={user} />}
        {tab === "profile" && <ProfileTab user={user} onUpdated={setUser} />}
      </div>

      {/* Mobile bottom nav */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: C.dark, display: "flex", justifyContent: "space-around", padding: "8px 0 12px", zIndex: 100, boxShadow: "0 -2px 12px rgba(0,0,0,0.2)" }}>
        {TABS.map(t => (
          <button key={t.k} onClick={() => setTab(t.k)} style={{
            background: "none", border: "none", color: tab === t.k ? C.green : "#8aa4cc",
            cursor: "pointer", textAlign: "center", padding: "4px 6px"
          }}>
            <div style={{ fontSize: 18 }}>{t.icon}</div>
            <div style={{ fontSize: 9, fontWeight: tab === t.k ? 700 : 400, marginTop: 2 }}>{t.label.split(" ")[1] || t.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}