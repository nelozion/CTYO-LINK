import { Resend } from 'resend';
import { requireAdmin, supabaseAdmin } from '@/lib/supabase/serverAdmin';

const resend = new Resend(process.env.RESEND_API_KEY);

const statusLabels = {
  'in-transit': 'In Transit',
  'out-for-delivery': 'Out for Delivery',
  'delivered': 'Delivered',
  'customs': 'Customs Clearance',
  'collected': 'Collected',
  'booked': 'Booked',
};

const statusEmojis = {
  'in-transit': '✈️',
  'out-for-delivery': '🚚',
  'delivered': '✅',
  'customs': '🛃',
  'collected': '📦',
  'booked': '📋',
};

export async function POST(request) {
  const authResult = await requireAdmin(request);
  if (authResult.error) {
    return Response.json({ error: authResult.error }, { status: authResult.status });
  }

  try {
    const { shipmentId } = await request.json();
    if (!shipmentId) {
      return Response.json({ error: 'shipmentId is required' }, { status: 400 });
    }

    const { data: shipment, error: fetchError } = await supabaseAdmin
      .from('cyto_shipments')
      .select('*')
      .eq('id', shipmentId)
      .maybeSingle();

    if (fetchError || !shipment) {
      return Response.json({ error: 'Shipment not found' }, { status: 404 });
    }
    if (!shipment.customer_email) {
      return Response.json({ error: 'No customer email on file for this shipment' }, { status: 400 });
    }

    const statusLabel = statusLabels[shipment.status] || shipment.status;
    const emoji = statusEmojis[shipment.status] || '📦';
    const trackingUrl = `https://cytolink.co.uk/tracking?ref=${shipment.tracking_number}`;

    const subject = `${emoji} Your Shipment is ${statusLabel} — ${shipment.tracking_number}`;

    const body = `
Dear ${shipment.customer_name},

Great news! Your Cyto-Link shipment has been updated.

📦 Tracking Number: ${shipment.tracking_number}
📍 Current Status: ${emoji} ${statusLabel}
🗺️ Route: ${(shipment.route || '').replace('uk', 'UK').replace('nigeria', 'Nigeria').replace('-', ' → ')}
🚢 Method: ${shipment.shipping_type === 'air' ? 'Air Cargo (5–7 days)' : 'Sea Cargo (6–8 weeks)'}
📅 Estimated Delivery: ${shipment.estimated_delivery ? new Date(shipment.estimated_delivery).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }) : 'TBC'}

${shipment.status === 'in-transit' ? "Your cargo is now on its way! We'll keep you updated as it progresses through customs and delivery." : ''}
${shipment.status === 'out-for-delivery' ? "Your shipment is out for delivery and should arrive very soon. Please ensure someone is available to receive it." : ''}
${shipment.status === 'delivered' ? "Your shipment has been successfully delivered. Thank you for choosing Cyto-Link!" : ''}

Track your shipment live at: ${trackingUrl}

If you have any questions, please contact us:
📱 WhatsApp: +44 7397 147412
📧 info@cyto-link.uk

Best regards,
Cyto-Link Ltd.
Denver Industrial Estate, Ferry Lane North, Rainham Essex RM13 9DD
  `.trim();

    await resend.emails.send({
      from: 'Cyto-Link Ltd. <onboarding@resend.dev>',
      to: shipment.customer_email,
      subject,
      text: body,
    });

    const existingUpdates = shipment.status_updates || [];
    await supabaseAdmin
      .from('cyto_shipments')
      .update({
        status_updates: [
          ...existingUpdates,
          { date: new Date().toISOString(), note: `Email notification sent to ${shipment.customer_email} — Status: ${statusLabel}` },
        ],
      })
      .eq('id', shipmentId);

    return Response.json({ success: true, sentTo: shipment.customer_email });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
