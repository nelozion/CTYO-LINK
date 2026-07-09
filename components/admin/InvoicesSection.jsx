'use client';

import { useState, useEffect } from "react";
import { CargoShipment, CargoQuote } from "@/api/entities";
import { jsPDF } from "jspdf";

const C = { navy: "#1B2E5E", green: "#3DAF4B", blue: "#5BB8D4", gray: "#F0F4F8" };
const fmtDate = d => d ? new Date(d).toLocaleDateString("en-GB") : "—";
const LOGO_URL = "https://media.base44.com/images/public/69c09ccee411c2a95fdb9709/7310823eb_dda7d6dd-5088-4990-a625-2e74ae560fa0.jpeg";

function generatePDF(doc, type, isReceipt) {
  const pdf = new jsPDF();
  const ref = doc.tracking_number || doc.quote_number;
  const docNum = (isReceipt ? "RCT-" : "INV-") + ref;
  const now = new Date().toLocaleDateString("en-GB");

  // Header background
  pdf.setFillColor(27, 46, 94);
  pdf.rect(0, 0, 210, 45, "F");

  // Company name
  pdf.setTextColor(61, 175, 75);
  pdf.setFontSize(20);
  pdf.setFont("helvetica", "bold");
  pdf.text("CYTO-LINK LTD.", 20, 18);

  pdf.setTextColor(91, 184, 212);
  pdf.setFontSize(9);
  pdf.setFont("helvetica", "normal");
  pdf.text("UK ↔ NIGERIA CARGO SPECIALISTS", 20, 26);
  pdf.text("📱 +44 7397 147412  |  📧 info@cyto-link.uk  |  London, UK", 20, 33);

  // Document title
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(16);
  pdf.setFont("helvetica", "bold");
  pdf.text(isReceipt ? "RECEIPT" : "INVOICE", 170, 20, { align: "right" });
  pdf.setFontSize(10);
  pdf.setFont("helvetica", "normal");
  pdf.text(docNum, 170, 28, { align: "right" });
  pdf.text(`Date: ${now}`, 170, 35, { align: "right" });

  // Customer info box
  pdf.setFillColor(240, 244, 248);
  pdf.rect(15, 52, 85, 40, "F");
  pdf.setTextColor(27, 46, 94);
  pdf.setFontSize(9);
  pdf.setFont("helvetica", "bold");
  pdf.text("BILL TO:", 20, 62);
  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(60, 60, 60);
  pdf.text(doc.customer_name || "—", 20, 70);
  if (doc.customer_email) pdf.text(doc.customer_email, 20, 77);
  if (doc.customer_phone) pdf.text(doc.customer_phone, 20, 84);

  // Shipment details box
  pdf.setFillColor(240, 244, 248);
  pdf.rect(110, 52, 85, 40, "F");
  pdf.setTextColor(27, 46, 94);
  pdf.setFontSize(9);
  pdf.setFont("helvetica", "bold");
  pdf.text("SHIPMENT DETAILS:", 115, 62);
  pdf.setFont("helvetica", "normal");
  pdf.setTextColor(60, 60, 60);
  pdf.text(`Ref: ${ref}`, 115, 70);
  const route = (doc.route || "").replace("uk", "UK").replace("nigeria", "Nigeria").replace("-", " → ");
  pdf.text(`Route: ${route}`, 115, 77);
  pdf.text(`Method: ${doc.shipping_type === "air" ? "Air Cargo" : "Sea Cargo"}`, 115, 84);

  // Table header
  const tableY = 102;
  pdf.setFillColor(27, 46, 94);
  pdf.rect(15, tableY, 180, 9, "F");
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(9);
  pdf.setFont("helvetica", "bold");
  pdf.text("Description", 20, tableY + 6.5);
  pdf.text("Weight", 110, tableY + 6.5);
  pdf.text("Rate", 140, tableY + 6.5);
  pdf.text("Amount", 175, tableY + 6.5, { align: "right" });

  // Table rows
  let rowY = tableY + 9;
  const items = [
    {
      desc: doc.description || (doc.items?.map(i => i.description).filter(Boolean).join(", ") || "Cargo Shipment"),
      weight: `${doc.weight || doc.chargeable_weight || 0} kg`,
      rate: doc.shipping_type === "air" ? (doc.route === "nigeria-uk" ? "£4.50/kg" : "£6.50/kg") : "£3/kg",
      amount: `£${doc.estimated_cost || 0}`,
    }
  ];

  items.forEach((item, i) => {
    if (i % 2 === 0) { pdf.setFillColor(252, 252, 252); } else { pdf.setFillColor(245, 248, 252); }
    pdf.rect(15, rowY, 180, 10, "F");
    pdf.setTextColor(40, 40, 40);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    pdf.text(item.desc.substring(0, 55), 20, rowY + 6.5);
    pdf.text(item.weight, 110, rowY + 6.5);
    pdf.text(item.rate, 140, rowY + 6.5);
    pdf.text(item.amount, 175, rowY + 6.5, { align: "right" });
    rowY += 10;
  });

  // Total
  const totalY = rowY + 10;
  pdf.setFillColor(27, 46, 94);
  pdf.rect(120, totalY, 75, 16, "F");
  pdf.setTextColor(255, 255, 255);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(11);
  pdf.text("TOTAL:", 125, totalY + 10.5);
  pdf.setTextColor(61, 175, 75);
  pdf.setFontSize(13);
  pdf.text(`£${doc.estimated_cost || 0}`, 193, totalY + 10.5, { align: "right" });

  // Status banner for receipt
  if (isReceipt) {
    pdf.setFillColor(61, 175, 75);
    pdf.rect(15, totalY + 22, 180, 12, "F");
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(11);
    pdf.setFont("helvetica", "bold");
    pdf.text("✓ PAYMENT RECEIVED — THANK YOU", 105, totalY + 30, { align: "center" });
  }

  // Footer
  const footerY = 268;
  pdf.setDrawColor(200, 215, 230);
  pdf.line(15, footerY, 195, footerY);
  pdf.setTextColor(120, 140, 165);
  pdf.setFontSize(8);
  pdf.setFont("helvetica", "normal");
  pdf.text("Cyto-Link Ltd. | London, United Kingdom | Lagos, Nigeria", 105, footerY + 6, { align: "center" });
  pdf.text("+44 7397 147412 | info@cyto-link.uk | www.cytolink.co.uk", 105, footerY + 12, { align: "center" });

  return { pdf, docNum, ref };
}

export default function InvoicesSection() {
  const [shipments, setShipments] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [docTypes, setDocTypes] = useState({});
  const [generating, setGenerating] = useState(null);
  const [sentIds, setSentIds] = useState([]);

  useEffect(() => {
    Promise.all([
      CargoShipment.list("-created_date", 200),
      CargoQuote.list("-created_date", 200),
    ]).then(([s, q]) => { setShipments(s || []); setQuotes(q || []); setLoading(false); });
  }, []);

  const allDocs = [
    ...shipments.map(s => ({ ...s, _type: "shipment", _ref: s.tracking_number })),
    ...quotes.map(q => ({ ...q, _type: "quote", _ref: q.quote_number })),
  ].sort((a, b) => new Date(b.created_date) - new Date(a.created_date));

  const q = search.toLowerCase();
  const filtered = search ? allDocs.filter(d =>
    d.customer_name?.toLowerCase().includes(q) ||
    d.customer_email?.toLowerCase().includes(q) ||
    d.customer_phone?.includes(q) ||
    d._ref?.toLowerCase().includes(q)
  ) : allDocs;

  const isReceipt = id => (docTypes[id] || "invoice") === "receipt";

  const downloadPDF = (doc) => {
    setGenerating(doc.id);
    const { pdf, docNum } = generatePDF(doc, doc._type, isReceipt(doc.id));
    pdf.save(`${docNum}.pdf`);
    setTimeout(() => setGenerating(null), 500);
  };

  const sendEmail = (doc) => {
    if (!doc.customer_email) return alert("No customer email on file.");
    const { pdf, docNum, ref } = generatePDF(doc, doc._type, isReceipt(doc.id));
    const type = isReceipt(doc.id) ? "Receipt" : "Invoice";
    const subj = encodeURIComponent(`${type} ${docNum} — Cyto-Link Ltd.`);
    const body = encodeURIComponent(
      `Dear ${doc.customer_name},\n\nPlease find your ${type.toLowerCase()} ${docNum} attached.\n\nRef: ${ref}\nAmount: £${doc.estimated_cost}\n\nThank you for choosing Cyto-Link Ltd.\n\nBest regards,\nCyto-Link Ltd.\n📱 +44 7397 147412\n📧 info@cyto-link.uk`
    );
    // Download PDF first, then open email
    pdf.save(`${docNum}.pdf`);
    setTimeout(() => {
      window.open(`mailto:${doc.customer_email}?subject=${subj}&body=${body}`);
      setSentIds(prev => [...prev, doc.id]);
    }, 300);
  };

  const sendWhatsApp = (doc) => {
    if (!doc.customer_phone) return alert("No phone number on file.");
    const { pdf, docNum, ref } = generatePDF(doc, doc._type, isReceipt(doc.id));
    const type = isReceipt(doc.id) ? "Receipt" : "Invoice";
    const phone = doc.customer_phone.replace(/\D/g, "");
    const msg = encodeURIComponent(
      `Hello ${doc.customer_name} 👋\n\nYour *${type}* from Cyto-Link Ltd.\n\n` +
      `📋 *Ref:* ${docNum}\n📦 *Tracking:* ${ref}\n💰 *Amount:* £${doc.estimated_cost}\n\n` +
      `Please find your document in the attached PDF.\n\nThank you for choosing Cyto-Link Ltd.! 🚢\n📧 info@cyto-link.uk | 📱 +44 7397 147412`
    );
    pdf.save(`${docNum}.pdf`);
    setTimeout(() => window.open(`https://wa.me/${phone}?text=${msg}`, "_blank"), 300);
  };

  const totalInvoices = allDocs.filter(d => (docTypes[d.id] || "invoice") !== "receipt").length;
  const totalReceipts = sentIds.length;
  const deliveredCount = shipments.filter(s => s.status === "delivered").length;

  return (
    <div>
      <div style={{ fontWeight: 900, color: C.navy, fontSize: 22, marginBottom: 20 }}>🧾 Invoices & Receipts</div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, marginBottom: 24 }}>
        {[
          ["Total Documents", allDocs.length, "📄", C.navy],
          ["Shipments", shipments.length, "🚢", C.green],
          ["Quotes", quotes.length, "📋", C.blue],
          ["Delivered", deliveredCount, "✅", "#27AE60"],
        ].map(([l, v, icon, color]) => (
          <div key={l} style={{ background: "#fff", borderRadius: 12, padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", borderLeft: `4px solid ${color}` }}>
            <div style={{ fontSize: 22 }}>{icon}</div>
            <div style={{ fontWeight: 900, color: C.navy, fontSize: 26 }}>{v}</div>
            <div style={{ fontSize: 12, color: "#888" }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{ marginBottom: 20 }}>
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="🔍 Search by customer name, email, phone or reference number..."
          style={{ width: "100%", maxWidth: 560, padding: "12px 16px", borderRadius: 10, border: "2px solid #d0dce8", fontSize: 14, boxSizing: "border-box", outline: "none" }} />
      </div>

      {loading ? <div style={{ textAlign: "center", padding: 40, color: "#888" }}>Loading...</div> : (
        <div style={{ display: "grid", gap: 12 }}>
          {filtered.map(doc => (
            <div key={doc.id} style={{ background: "#fff", borderRadius: 12, padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid #e8eef5" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                    <span style={{ background: doc._type === "shipment" ? C.navy : "#8E44AD", color: "#fff", padding: "2px 10px", borderRadius: 8, fontSize: 10, fontWeight: 700 }}>
                      {doc._type === "shipment" ? "🚢 Shipment" : "📋 Quote"}
                    </span>
                  </div>
                  <div style={{ fontWeight: 800, color: C.navy, fontSize: 15 }}>{doc.customer_name}</div>
                  <div style={{ fontFamily: "monospace", color: doc._type === "shipment" ? C.green : C.blue, fontWeight: 700, fontSize: 14 }}>{doc._ref}</div>
                  <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>{doc.customer_email} {doc.customer_phone && `· ${doc.customer_phone}`}</div>
                  <div style={{ fontSize: 12, color: "#999" }}>{fmtDate(doc.created_date)} · {doc.shipping_type === "air" ? "✈️ Air" : "🚢 Sea"}</div>
                </div>
                <div style={{ textAlign: "right", marginRight: 8 }}>
                  <div style={{ fontWeight: 900, color: C.green, fontSize: 20 }}>£{doc.estimated_cost}</div>
                  {sentIds.includes(doc.id) && <div style={{ fontSize: 11, color: "#27AE60", fontWeight: 700 }}>✅ Sent</div>}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <select value={docTypes[doc.id] || "invoice"} onChange={e => setDocTypes({ ...docTypes, [doc.id]: e.target.value })}
                    style={{ padding: "7px 10px", borderRadius: 7, border: "1px solid #d0dce8", fontSize: 12, cursor: "pointer" }}>
                    <option value="invoice">📄 Invoice</option>
                    <option value="receipt">🧾 Receipt</option>
                  </select>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => downloadPDF(doc)} disabled={generating === doc.id}
                      style={{ background: C.navy, color: "#fff", border: "none", padding: "7px 12px", borderRadius: 7, fontWeight: 700, fontSize: 12, cursor: "pointer", flex: 1 }}>
                      {generating === doc.id ? "..." : "⬇️ PDF"}
                    </button>
                    <button onClick={() => sendEmail(doc)}
                      style={{ background: C.blue, color: "#fff", border: "none", padding: "7px 12px", borderRadius: 7, fontWeight: 700, fontSize: 12, cursor: "pointer", flex: 1 }}>
                      📧
                    </button>
                    <button onClick={() => sendWhatsApp(doc)}
                      style={{ background: "#25D366", color: "#fff", border: "none", padding: "7px 12px", borderRadius: 7, fontWeight: 700, fontSize: 12, cursor: "pointer", flex: 1 }}>
                      💬
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: 60, background: "#fff", borderRadius: 14, color: "#bbb" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🧾</div>
              <div style={{ fontWeight: 700, color: C.navy }}>No documents found</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}