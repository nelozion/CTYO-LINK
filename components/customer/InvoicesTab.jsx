'use client';

import { useState, useEffect } from "react";
import { CargoShipment, CargoQuote } from "@/api/entities";

const C = { navy: "#1B2E5E", green: "#3DAF4B", blue: "#5BB8D4", gray: "#F0F4F8" };
const INVOICE_URL = "/api/generate-invoice";
const fmtDate = d => d ? new Date(d).toLocaleDateString("en-GB") : "—";
const routeLabel = r => (r || "").replace("uk", "🇬🇧 UK").replace("nigeria", "🇳🇬 Nigeria").replace("-", " → ");

export default function InvoicesTab({ user }) {
  const [shipments, setShipments] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(null);
  const [docType, setDocType] = useState({});

  useEffect(() => {
    if (!user) return;
    Promise.all([
      CargoShipment.filter({ created_by: user.email }, "-created_date"),
      CargoQuote.filter({ created_by: user.email }, "-created_date"),
    ]).then(([s, q]) => {
      setShipments(s || []);
      setQuotes(q || []);
      setLoading(false);
    });
  }, [user]);

  const download = async (data, isShipment) => {
    const id = data.id;
    const type = docType[id] || "invoice";
    setGenerating(id);
    const body = isShipment ? { shipment: data, type } : { quote: data, type };
    const res = await fetch(INVOICE_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const html = await res.text();
    const blob = new Blob([html], { type: "text/html" });
    window.open(URL.createObjectURL(blob), "_blank");
    setGenerating(null);
  };

  if (loading) return <div style={{ textAlign: "center", padding: 60, color: "#888" }}>Loading...</div>;

  const allDocs = [
    ...shipments.map(s => ({ ...s, _type: "shipment", _ref: s.tracking_number })),
    ...quotes.map(q => ({ ...q, _type: "quote", _ref: q.quote_number })),
  ].sort((a, b) => new Date(b.created_date) - new Date(a.created_date));

  if (allDocs.length === 0) return (
    <div style={{ textAlign: "center", padding: 60, background: "#fff", borderRadius: 14, color: "#bbb" }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>🧾</div>
      <div style={{ fontSize: 16, fontWeight: 700, color: C.navy }}>No invoices yet</div>
      <div style={{ fontSize: 13, marginTop: 6 }}>Invoices and receipts will appear here once you have shipments or quotes.</div>
    </div>
  );

  return (
    <div>
      <div style={{ fontWeight: 900, color: C.navy, fontSize: 20, marginBottom: 8 }}>🧾 Invoices & Receipts</div>
      <div style={{ fontSize: 13, color: "#888", marginBottom: 20 }}>Download invoices or receipts for any of your shipments or quotes.</div>
      <div style={{ display: "grid", gap: 12 }}>
        {allDocs.map(doc => (
          <div key={doc.id} style={{ background: "#fff", borderRadius: 12, padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid #e8eef5", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                <span style={{ background: doc._type === "shipment" ? C.navy : "#8E44AD", color: "#fff", padding: "2px 10px", borderRadius: 8, fontSize: 10, fontWeight: 700 }}>
                  {doc._type === "shipment" ? "🚢 Shipment" : "📋 Quote"}
                </span>
              </div>
              <div style={{ fontFamily: "monospace", fontWeight: 800, color: C.navy, fontSize: 15 }}>{doc._ref}</div>
              <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>{fmtDate(doc.created_date)} · {routeLabel(doc.route)}</div>
            </div>
            <div style={{ textAlign: "right", marginRight: 8 }}>
              <div style={{ fontWeight: 900, color: C.green, fontSize: 18 }}>£{doc.estimated_cost}</div>
              <div style={{ fontSize: 11, color: "#999" }}>{doc.shipping_type === "air" ? "✈️ Air" : "🚢 Sea"}</div>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
              <select value={docType[doc.id] || "invoice"} onChange={e => setDocType({ ...docType, [doc.id]: e.target.value })}
                style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #d0dce8", fontSize: 12, cursor: "pointer" }}>
                <option value="invoice">📄 Invoice</option>
                <option value="receipt">🧾 Receipt</option>
              </select>
              <button onClick={() => download(doc, doc._type === "shipment")} disabled={generating === doc.id}
                style={{ background: C.navy, color: "#fff", border: "none", padding: "9px 18px", borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: "pointer", whiteSpace: "nowrap" }}>
                {generating === doc.id ? "..." : "⬇️ Download"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}