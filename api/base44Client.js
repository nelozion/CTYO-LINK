import { auth } from '@/lib/supabase/api';

// Preserves the exact `base44.auth.me()`, `base44.auth.logout()`, etc.
// call pattern used throughout the original pages, now backed by Supabase.
export const base44 = { auth };
