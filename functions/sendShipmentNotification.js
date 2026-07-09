import { supabase } from '@/lib/supabase/client';

// Matches the original Base44 function-invocation shape: { data: {...} }
export async function sendShipmentNotification(payload) {
  const { data: { session } } = await supabase.auth.getSession();
  const res = await fetch('/api/functions/sendShipmentNotification', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
    },
    body: JSON.stringify(payload),
  });
  const json = await res.json().catch(() => ({}));
  return { data: json };
}
