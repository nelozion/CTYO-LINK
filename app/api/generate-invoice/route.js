const C = { navy: '#1B2E5E', green: '#3DAF4B', blue: '#5BB8D4', gray: '#F0F4F8' };

function fmtDate(d) {
  return d ? new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }) : '—';
}

function buildHtml({ data, isShipment, type }) {
  const typeLabel = type === 'receipt' ? 'Receipt' : 'Invoice';
  const ref = isShipment ? data.tracking_number : data.quote_number;
  const refLabel = isShipment ? 'Tracking Number' : 'Quote Number';
  const routeLabel = (data.route || '').replace('uk', 'UK').replace('nigeria', 'Nigeria').replace('-', ' → ');
  const methodLabel = data.shipping_type === 'air' ? 'Air Cargo' : 'Sea Cargo';
  const cost = parseFloat(data.estimated_cost || 0).toFixed(2);
  const cur = data.currency || '£';

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<title>${typeLabel} — ${ref}</title>
<style>
  body { font-family: 'Segoe UI', system-ui, sans-serif; background: ${C.gray}; margin: 0; padding: 40px 20px; }
  .doc { max-width: 640px; margin: 0 auto; background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
  .header { background: linear-gradient(135deg, ${C.navy}, #0D1B3E); padding: 32px 40px; color: #fff; }
  .header h1 { margin: 0; font-size: 22px; letter-spacing: 1px; color: ${C.green}; }
  .header p { margin: 4px 0 0; font-size: 12px; color: ${C.blue}; letter-spacing: 0.5px; }
  .badge { display: inline-block; background: rgba(255,255,255,0.15); color: #fff; padding: 4px 14px; border-radius: 20px; font-size: 11px; font-weight: 700; margin-top: 14px; }
  .body { padding: 32px 40px; }
  .row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eef2f7; font-size: 14px; }
  .row span:first-child { color: #888; }
  .row span:last-child { color: #222; font-weight: 600; }
  .total { background: ${C.navy}; color: #fff; border-radius: 10px; padding: 18px 20px; display: flex; justify-content: space-between; align-items: center; margin-top: 24px; }
  .total .label { font-size: 13px; opacity: 0.8; }
  .total .amount { font-size: 26px; font-weight: 900; color: ${C.green}; }
  .footer { text-align: center; padding: 20px 40px 32px; color: #aaa; font-size: 11px; }
  @media print { body { background: #fff; padding: 0; } .doc { box-shadow: none; } }
</style>
</head>
<body>
  <div class="doc">
    <div class="header">
      <h1>CYTO-LINK LTD.</h1>
      <p>UK ↔ NIGERIA CARGO SPECIALISTS</p>
      <div class="badge">${typeLabel.toUpperCase()}</div>
    </div>
    <div class="body">
      <div class="row"><span>${refLabel}</span><span>${ref || '—'}</span></div>
      <div class="row"><span>Date</span><span>${fmtDate(data.created_date)}</span></div>
      <div class="row"><span>Customer</span><span>${data.customer_name || '—'}</span></div>
      <div class="row"><span>Email</span><span>${data.customer_email || '—'}</span></div>
      ${data.customer_phone ? `<div class="row"><span>Phone</span><span>${data.customer_phone}</span></div>` : ''}
      <div class="row"><span>Route</span><span>${routeLabel || '—'}</span></div>
      <div class="row"><span>Method</span><span>${methodLabel}</span></div>
      ${data.weight ? `<div class="row"><span>Weight</span><span>${data.weight} kg</span></div>` : ''}
      ${data.chargeable_weight ? `<div class="row"><span>Chargeable Weight</span><span>${data.chargeable_weight} kg</span></div>` : ''}
      <div class="total">
        <span class="label">TOTAL ${type === 'receipt' ? 'PAID' : 'DUE'}</span>
        <span class="amount">${cur}${cost}</span>
      </div>
    </div>
    <div class="footer">
      Cyto-Link Ltd. · Denver Industrial Estate, Ferry Lane North, Rainham Essex RM13 9DD<br />
      +44 7397 147412 · info@cyto-link.uk
    </div>
  </div>
</body>
</html>`;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { shipment, quote, type } = body;
    const isShipment = !!shipment;
    const data = shipment || quote;

    if (!data) {
      return new Response('Missing shipment or quote data', { status: 400 });
    }

    const html = buildHtml({ data, isShipment, type: type || 'invoice' });
    return new Response(html, { headers: { 'Content-Type': 'text/html' } });
  } catch (error) {
    return new Response(`Error generating document: ${error.message}`, { status: 500 });
  }
}
