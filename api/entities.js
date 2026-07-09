import { CargoQuote, CargoShipment, CargoContact, auth } from '@/lib/supabase/api';

export { CargoQuote, CargoShipment, CargoContact };

// auth sdk (matches original: export const User = base44.auth;)
export const User = auth;
