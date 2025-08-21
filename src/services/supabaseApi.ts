import { supabase } from '../lib/supabase';
import type { Database } from '../lib/supabase';

type Tables = Database['public']['Tables'];

// Auth API
export const authAPI = {
  signUp: async (email: string, password: string, username: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username,
        },
      },
    });
    if (error) throw error;
    return data;
  },

  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  getCurrentUser: async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  },
};

// Categories API
export const categoriesAPI = {
  getAll: async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('is_active', true)
      .order('name');
    
    if (error) throw error;
    return data;
  },

  getById: async (id: number) => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  create: async (category: Tables['categories']['Insert']) => {
    const { data, error } = await supabase
      .from('categories')
      .insert(category)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  update: async (id: number, category: Tables['categories']['Update']) => {
    const { data, error } = await supabase
      .from('categories')
      .update({ ...category, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  delete: async (id: number) => {
    const { error } = await supabase
      .from('categories')
      .update({ is_active: false, updated_at: new Date().toISOString() })
      .eq('id', id);
    
    if (error) throw error;
  },
};

// Products API
export const productsAPI = {
  getAll: async (params?: { search?: string; category?: number; lowStock?: boolean }) => {
    let query = supabase
      .from('products')
      .select(`
        *,
        categories (
          id,
          name
        )
      `)
      .eq('is_active', true);

    if (params?.search) {
      query = query.or(`name.ilike.%${params.search}%,sku.ilike.%${params.search}%`);
    }

    if (params?.category) {
      query = query.eq('category_id', params.category);
    }

    if (params?.lowStock) {
      query = query.filter('stock', 'lte', 'min_stock');
    }

    const { data, error } = await query.order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  getById: async (id: number) => {
    const { data, error } = await supabase
      .from('products')
      .select(`
        *,
        categories (
          id,
          name
        )
      `)
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  create: async (product: Tables['products']['Insert']) => {
    const { data, error } = await supabase
      .from('products')
      .insert(product)
      .select(`
        *,
        categories (
          id,
          name
        )
      `)
      .single();
    
    if (error) throw error;
    return data;
  },

  update: async (id: number, product: Tables['products']['Update']) => {
    const { data, error } = await supabase
      .from('products')
      .update({ ...product, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select(`
        *,
        categories (
          id,
          name
        )
      `)
      .single();
    
    if (error) throw error;
    return data;
  },

  delete: async (id: number) => {
    const { error } = await supabase
      .from('products')
      .update({ is_active: false, updated_at: new Date().toISOString() })
      .eq('id', id);
    
    if (error) throw error;
  },

  getLowStock: async () => {
    const { data, error } = await supabase
      .from('products')
      .select(`
        *,
        categories (
          id,
          name
        )
      `)
      .eq('is_active', true)
      .filter('stock', 'lte', 'min_stock')
      .order('stock');
    
    if (error) throw error;
    return data;
  },
};

// Customers API
export const customersAPI = {
  getAll: async (params?: { search?: string; page?: number; limit?: number }) => {
    let query = supabase
      .from('customers')
      .select('*', { count: 'exact' })
      .eq('is_active', true);

    if (params?.search) {
      query = query.or(`name.ilike.%${params.search}%,email.ilike.%${params.search}%,phone.ilike.%${params.search}%`);
    }

    if (params?.page && params?.limit) {
      const from = (params.page - 1) * params.limit;
      const to = from + params.limit - 1;
      query = query.range(from, to);
    }

    const { data, error, count } = await query.order('name');
    
    if (error) throw error;
    return { customers: data, totalItems: count || 0 };
  },

  getById: async (id: number) => {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  create: async (customer: Tables['customers']['Insert']) => {
    const { data, error } = await supabase
      .from('customers')
      .insert(customer)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  update: async (id: number, customer: Tables['customers']['Update']) => {
    const { data, error } = await supabase
      .from('customers')
      .update({ ...customer, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  delete: async (id: number) => {
    const { error } = await supabase
      .from('customers')
      .update({ is_active: false, updated_at: new Date().toISOString() })
      .eq('id', id);
    
    if (error) throw error;
  },
};

// Invoices API
export const invoicesAPI = {
  getAll: async (params?: { type?: string; status?: string; search?: string }) => {
    let query = supabase
      .from('invoices')
      .select(`
        *,
        customers (
          id,
          name
        ),
        invoice_items (
          id,
          quantity,
          price,
          gst_rate,
          gst_amount,
          total,
          products (
            id,
            name,
            unit
          )
        )
      `);

    if (params?.type) {
      query = query.eq('type', params.type);
    }

    if (params?.status) {
      query = query.eq('status', params.status);
    }

    if (params?.search) {
      query = query.ilike('invoice_number', `%${params.search}%`);
    }

    const { data, error } = await query.order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  getById: async (id: number) => {
    const { data, error } = await supabase
      .from('invoices')
      .select(`
        *,
        customers (
          id,
          name,
          email,
          phone,
          address,
          gst_number
        ),
        invoice_items (
          id,
          quantity,
          price,
          gst_rate,
          gst_amount,
          total,
          products (
            id,
            name,
            description,
            unit
          )
        )
      `)
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  create: async (invoiceData: {
    customer_id: number;
    type: 'invoice' | 'quotation';
    notes?: string;
    due_date?: string;
    items: Array<{
      product_id: number;
      quantity: number;
      price: number;
      gst_rate: number;
    }>;
  }) => {
    // Generate invoice number
    const { data: lastInvoice } = await supabase
      .from('invoices')
      .select('invoice_number')
      .eq('type', invoiceData.type)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    const prefix = invoiceData.type === 'invoice' ? 'INV' : 'QUO';
    const nextNumber = lastInvoice 
      ? parseInt(lastInvoice.invoice_number.split('-')[1]) + 1 
      : 1;
    const invoice_number = `${prefix}-${String(nextNumber).padStart(6, '0')}`;

    // Calculate totals
    let subtotal = 0;
    let total_gst = 0;

    const calculatedItems = invoiceData.items.map(item => {
      const itemTotal = item.quantity * item.price;
      const gstAmount = (itemTotal * item.gst_rate) / 100;
      subtotal += itemTotal;
      total_gst += gstAmount;

      return {
        product_id: item.product_id,
        quantity: item.quantity,
        price: item.price,
        gst_rate: item.gst_rate,
        gst_amount: gstAmount,
        total: itemTotal + gstAmount
      };
    });

    const total = subtotal + total_gst;

    // Create invoice
    const { data: invoice, error: invoiceError } = await supabase
      .from('invoices')
      .insert({
        invoice_number,
        customer_id: invoiceData.customer_id,
        type: invoiceData.type,
        subtotal,
        total_gst,
        total,
        notes: invoiceData.notes,
        due_date: invoiceData.due_date
      })
      .select()
      .single();

    if (invoiceError) throw invoiceError;

    // Create invoice items
    const itemsWithInvoiceId = calculatedItems.map(item => ({
      ...item,
      invoice_id: invoice.id
    }));

    const { error: itemsError } = await supabase
      .from('invoice_items')
      .insert(itemsWithInvoiceId);

    if (itemsError) throw itemsError;

    // Update product stock for invoices
    if (invoiceData.type === 'invoice') {
      for (const item of calculatedItems) {
        const { error: stockError } = await supabase.rpc('decrement_stock', {
          product_id: item.product_id,
          quantity: item.quantity
        });
        if (stockError) console.warn('Failed to update stock:', stockError);
      }
    }

    return invoice;
  },

  update: async (id: number, invoice: Tables['invoices']['Update']) => {
    const { data, error } = await supabase
      .from('invoices')
      .update({ ...invoice, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  delete: async (id: number) => {
    const { error } = await supabase
      .from('invoices')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },
};

// Dashboard API
export const dashboardAPI = {
  getStats: async () => {
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));

    // Get basic counts
    const [
      { count: totalCustomers },
      { count: totalProducts },
      { data: lowStockProducts },
      { data: monthlyInvoices },
      { data: dailyInvoices },
      { count: pendingInvoices },
      { data: recentInvoices }
    ] = await Promise.all([
      supabase.from('customers').select('*', { count: 'exact', head: true }).eq('is_active', true),
      supabase.from('products').select('*', { count: 'exact', head: true }).eq('is_active', true),
      supabase.from('products').select('*').eq('is_active', true).filter('stock', 'lte', 'min_stock'),
      supabase.from('invoices').select('total').eq('type', 'invoice').neq('status', 'cancelled').gte('created_at', startOfMonth.toISOString()),
      supabase.from('invoices').select('total').eq('type', 'invoice').neq('status', 'cancelled').gte('created_at', startOfDay.toISOString()),
      supabase.from('invoices').select('*', { count: 'exact', head: true }).eq('type', 'invoice').in('status', ['draft', 'sent']),
      supabase.from('invoices').select(`
        *,
        customers (
          name
        )
      `).order('created_at', { ascending: false }).limit(5)
    ]);

    const monthlyRevenue = monthlyInvoices?.reduce((sum, inv) => sum + parseFloat(inv.total), 0) || 0;
    const dailyRevenue = dailyInvoices?.reduce((sum, inv) => sum + parseFloat(inv.total), 0) || 0;

    // Generate sales data for the last 7 months
    const salesData = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
      const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0);

      const { data: monthInvoices } = await supabase
        .from('invoices')
        .select('total')
        .eq('type', 'invoice')
        .neq('status', 'cancelled')
        .gte('created_at', startOfMonth.toISOString())
        .lte('created_at', endOfMonth.toISOString());

      const monthlyTotal = monthInvoices?.reduce((sum, inv) => sum + parseFloat(inv.total), 0) || 0;
      
      salesData.push({
        month: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        revenue: monthlyTotal
      });
    }

    return {
      stats: {
        totalCustomers: totalCustomers || 0,
        totalProducts: totalProducts || 0,
        lowStockProducts: lowStockProducts?.length || 0,
        monthlyRevenue,
        dailyRevenue,
        pendingInvoices: pendingInvoices || 0
      },
      recentInvoices: recentInvoices || [],
      salesData
    };
  },

  getSalesReport: async (params?: { startDate?: string; endDate?: string }) => {
    let query = supabase
      .from('invoices')
      .select(`
        *,
        customers (
          id,
          name
        ),
        invoice_items (
          id,
          quantity,
          price,
          gst_rate,
          gst_amount,
          total,
          products (
            id,
            name
          )
        )
      `)
      .eq('type', 'invoice')
      .neq('status', 'cancelled');

    if (params?.startDate && params?.endDate) {
      query = query
        .gte('created_at', params.startDate)
        .lte('created_at', params.endDate);
    }

    const { data: invoices, error } = await query.order('created_at', { ascending: false });
    
    if (error) throw error;

    // Calculate GST summary
    const gstSummary = {
      gst0: 0,
      gst5: 0,
      gst12: 0,
      gst18: 0,
      gst28: 0
    };

    invoices?.forEach(invoice => {
      invoice.invoice_items?.forEach(item => {
        const rate = item.gst_rate;
        if (rate === 0) gstSummary.gst0 += parseFloat(item.gst_amount);
        else if (rate === 5) gstSummary.gst5 += parseFloat(item.gst_amount);
        else if (rate === 12) gstSummary.gst12 += parseFloat(item.gst_amount);
        else if (rate === 18) gstSummary.gst18 += parseFloat(item.gst_amount);
        else if (rate === 28) gstSummary.gst28 += parseFloat(item.gst_amount);
      });
    });

    const totalRevenue = invoices?.reduce((sum, inv) => sum + parseFloat(inv.total), 0) || 0;
    const totalGst = invoices?.reduce((sum, inv) => sum + parseFloat(inv.total_gst), 0) || 0;

    return {
      invoices: invoices || [],
      summary: {
        totalInvoices: invoices?.length || 0,
        totalRevenue,
        totalGst,
        gstSummary
      }
    };
  },
};