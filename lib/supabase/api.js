import { supabase } from './client';

// ============================================================
// Mirrors the shape of Cyto-Link's original base44 auth object
// and CargoQuote/CargoShipment/CargoContact entities, backed by
// Supabase underneath.
// ============================================================

export const auth = {
  async isAuthenticated() {
    const { data: { user } } = await supabase.auth.getUser();
    return !!user;
  },

  async me() {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user) {
      const err = new Error('Not authenticated');
      err.status = 401;
      throw err;
    }
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    return {
      id: user.id,
      email: user.email,
      full_name: profile?.full_name || user.user_metadata?.full_name || '',
      phone: profile?.phone || '',
      address: profile?.saved_addresses?.[0]?.address || '',
      role: profile?.role || 'customer',
    };
  },

  async updateMe(fields) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');
    const { full_name, phone, ...rest } = fields;
    const { error } = await supabase
      .from('profiles')
      .update({ full_name, phone, ...rest, updated_at: new Date().toISOString() })
      .eq('id', user.id);
    if (error) throw error;
    return this.me();
  },

  async logout(redirectTo) {
    await supabase.auth.signOut();
    if (typeof window !== 'undefined') {
      window.location.href = redirectTo || '/';
    }
  },

  redirectToLogin(redirectTo) {
    if (typeof window !== 'undefined') {
      const back = redirectTo || window.location.href;
      window.location.href = `/login?redirect=${encodeURIComponent(back)}`;
    }
  },
};

// ---------------- ENTITIES (generic CRUD per table) ----------------
function makeEntity(table) {
  return {
    async list(orderBy = '-created_date', limit = 100) {
      const col = orderBy.replace(/^-/, '');
      const asc = !orderBy.startsWith('-');
      const { data, error } = await supabase
        .from(table)
        .select('*')
        .order(col, { ascending: asc })
        .limit(limit);
      if (error) throw error;
      return data;
    },

    async filter(filters = {}, orderBy = '-created_date', limit = 100) {
      const col = orderBy.replace(/^-/, '');
      const asc = !orderBy.startsWith('-');
      let q = supabase.from(table).select('*');
      Object.entries(filters).forEach(([k, v]) => {
        q = q.eq(k, v);
      });
      const { data, error } = await q.order(col, { ascending: asc }).limit(limit);
      if (error) throw error;
      return data;
    },

    async create(fields) {
      // Base44 auto-stamped every record with the creating user's email
      // as `created_by` — replicate that here so "my quotes/shipments"
      // filtering by created_by continues to work.
      let created_by = fields.created_by;
      if (!created_by) {
        const { data: { user } } = await supabase.auth.getUser();
        created_by = user?.email || 'anonymous';
      }
      const { data, error } = await supabase
        .from(table)
        .insert({ ...fields, created_by })
        .select()
        .single();
      if (error) throw error;
      return data;
    },

    async update(id, fields) {
      const { data, error } = await supabase
        .from(table)
        .update({ ...fields, updated_date: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },

    async delete(id) {
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (error) throw error;
    },
  };
}

export const CargoQuote = makeEntity('cyto_quotes');
export const CargoShipment = makeEntity('cyto_shipments');
export const CargoContact = makeEntity('cyto_contacts');
