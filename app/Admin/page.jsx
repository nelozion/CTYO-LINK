'use client';

import { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import QuotesSection from "@/components/admin/QuotesSection";
import ShipmentManagement from "@/components/admin/ShipmentManagement";
import CustomerSearch from "@/components/admin/CustomerSearch";
import MessagesSection from "@/components/admin/MessagesSection";
import InvoicesSection from "@/components/admin/InvoicesSection";

const C = { navy: "#1B2E5E", green: "#3DAF4B", blue: "#5BB8D4", gray: "#F0F4F8", dark: "#0D1B3E" };
const LOGO = "https://media.base44.com/images/public/69c09ccee411c2a95fdb9709/7310823eb_dda7d6dd-5088-4990-a625-2e74ae560fa0.jpeg";

const TABS = [
  { k: "quotes", icon: "📋", label: "Quotes" },
  { k: "shipments", icon: "🚢", label: "Shipments" },
  { k: "search", icon: "🔍", label: "Customer Search" },
  { k: "messages", icon: "💬", label: "Messages" },
  { k: "invoices", icon: "🧾", label: "Invoices" },
];

export default function Admin() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("quotes");

  useEffect(() => {
    base44.auth.isAuthenticated().then(async (authed) => {
      if (!authed) { setLoading(false); return; }
      const me = await base44.auth.me();
      setUser(me);
      setLoading(false);
    });
  }, []);

  if (loading) return (
    <div style={{ minHeight: "100vh", background: C.gray, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>⏳</div>
        <div style={{ color: C.navy, fontWeight: 700 }}>Loading...</div>
      </div>
    </div>
  );

  if (!user) return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(135deg,${C.dark},${C.navy})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#fff", borderRadius: 20, padding: "48px 40px", width: 360, textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
        <img src={LOGO} alt="Cyto-Link" style={{ height: 64, borderRadius: 10, marginBottom: 16, objectFit: "cover" }} />
        <div style={{ fontWeight: 900, color: C.navy, fontSize: 20, marginBottom: 6 }}>CYTO-LINK LTD.</div>
        <div style={{ color: "#888", fontSize: 13, marginBottom: 28 }}>Admin Dashboard — Sign in to continue</div>
        <button onClick={() => base44.auth.redirectToLogin(window.location.href)}
          style={{ width: "100%", background: C.navy, color: "#fff", padding: 14, borderRadius: 10, border: "none", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
          🔐 Sign In with Email
        </button>
        <div style={{ marginTop: 14 }}>
          <a href="/Home" style={{ color: "#aaa", fontSize: 12 }}>← Back to Home</a>
        </div>
      </div>
    </div>
  );

  if (user.role !== "admin") return (
    <div style={{ minHeight: "100vh", background: C.gray, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#fff", borderRadius: 16, padding: "48px 40px", textAlign: "center", maxWidth: 400 }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>🚫</div>
        <div style={{ fontWeight: 900, color: C.navy, fontSize: 20, marginBottom: 8 }}>Access Denied</div>
        <div style={{ color: "#888", fontSize: 14, marginBottom: 24 }}>Your account does not have admin privileges.</div>
        <button onClick={() => base44.auth.logout("/Home")} style={{ background: C.navy, color: "#fff", padding: "10px 24px", borderRadius: 8, border: "none", fontWeight: 700, cursor: "pointer" }}>Sign Out</button>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", minHeight: "100vh", background: C.gray }}>
      <div style={{ background: C.dark, boxShadow: "0 2px 12px rgba(0,0,0,0.3)", position: "sticky", top: 0, zIndex: 200 }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "10px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <img src={LOGO} alt="Cyto-Link" style={{ height: 38, borderRadius: 6, objectFit: "cover" }} />
            <div>
              <div style={{ color: C.green, fontWeight: 900, fontSize: 14, letterSpacing: 0.5 }}>CYTO-LINK LTD.</div>
              <div style={{ color: C.blue, fontSize: 10 }}>Admin Dashboard</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 4, overflowX: "auto", flex: 1, justifyContent: "center" }}>
            {TABS.map(t => (
              <button key={t.k} onClick={() => setTab(t.k)} style={{
                background: tab === t.k ? "rgba(255,255,255,0.18)" : "transparent",
                border: tab === t.k ? "1px solid rgba(255,255,255,0.2)" : "1px solid transparent",
                color: tab === t.k ? "#fff" : "#8aa4cc",
                padding: "8px 16px", borderRadius: 8, fontWeight: tab === t.k ? 700 : 500,
                fontSize: 13, cursor: "pointer", whiteSpace: "nowrap"
              }}>
                {t.icon} {t.label}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
            <a href="/Home" style={{ background: "rgba(255,255,255,0.08)", color: "#8aa4cc", padding: "7px 12px", borderRadius: 8, fontSize: 12, textDecoration: "none" }}>🌐 Home</a>
            <button onClick={() => base44.auth.logout("/Home")} style={{ background: "rgba(255,255,255,0.08)", border: "none", color: "#8aa4cc", padding: "7px 12px", borderRadius: 8, fontSize: 12, cursor: "pointer" }}>🔒 Logout</button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "28px 24px 80px" }}>
        {tab === "quotes" && <QuotesSection />}
        {tab === "shipments" && <ShipmentManagement />}
        {tab === "search" && <CustomerSearch />}
        {tab === "messages" && <MessagesSection />}
        {tab === "invoices" && <InvoicesSection />}
      </div>

      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: C.dark, display: "flex", justifyContent: "space-around", padding: "8px 0 12px", zIndex: 100, boxShadow: "0 -2px 12px rgba(0,0,0,0.2)" }}>
        {TABS.map(t => (
          <button key={t.k} onClick={() => setTab(t.k)} style={{ background: "none", border: "none", color: tab === t.k ? C.green : "#8aa4cc", cursor: "pointer", textAlign: "center", padding: "4px 6px" }}>
            <div style={{ fontSize: 18 }}>{t.icon}</div>
            <div style={{ fontSize: 9, fontWeight: tab === t.k ? 700 : 400, marginTop: 2 }}>{t.label.split(" ")[0]}</div>
          </button>
        ))}
      </div>
    </div>
  );
}