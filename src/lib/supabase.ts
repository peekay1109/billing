import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          username: string;
          email: string;
          role: 'admin' | 'user';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          username: string;
          email: string;
          role?: 'admin' | 'user';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          email?: string;
          role?: 'admin' | 'user';
          updated_at?: string;
        };
      };
      categories: {
        Row: {
          id: number;
          name: string;
          description: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: number;
          name: string;
          description?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: number;
          name?: string;
          description?: string | null;
          is_active?: boolean;
          updated_at?: string;
        };
      };
      products: {
        Row: {
          id: number;
          name: string;
          description: string | null;
          sku: string;
          category_id: number;
          price: number;
          cost: number;
          stock: number;
          min_stock: number;
          gst_rate: number;
          unit: string;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: number;
          name: string;
          description?: string | null;
          sku: string;
          category_id: number;
          price: number;
          cost: number;
          stock?: number;
          min_stock?: number;
          gst_rate?: number;
          unit?: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: number;
          name?: string;
          description?: string | null;
          sku?: string;
          category_id?: number;
          price?: number;
          cost?: number;
          stock?: number;
          min_stock?: number;
          gst_rate?: number;
          unit?: string;
          is_active?: boolean;
          updated_at?: string;
        };
      };
      customers: {
        Row: {
          id: number;
          name: string;
          email: string | null;
          phone: string | null;
          address: string | null;
          gst_number: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: number;
          name: string;
          email?: string | null;
          phone?: string | null;
          address?: string | null;
          gst_number?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: number;
          name?: string;
          email?: string | null;
          phone?: string | null;
          address?: string | null;
          gst_number?: string | null;
          is_active?: boolean;
          updated_at?: string;
        };
      };
      invoices: {
        Row: {
          id: number;
          invoice_number: string;
          customer_id: number;
          type: 'invoice' | 'quotation';
          status: 'draft' | 'sent' | 'paid' | 'cancelled';
          subtotal: number;
          total_gst: number;
          total: number;
          notes: string | null;
          due_date: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: number;
          invoice_number: string;
          customer_id: number;
          type?: 'invoice' | 'quotation';
          status?: 'draft' | 'sent' | 'paid' | 'cancelled';
          subtotal: number;
          total_gst: number;
          total: number;
          notes?: string | null;
          due_date?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: number;
          invoice_number?: string;
          customer_id?: number;
          type?: 'invoice' | 'quotation';
          status?: 'draft' | 'sent' | 'paid' | 'cancelled';
          subtotal?: number;
          total_gst?: number;
          total?: number;
          notes?: string | null;
          due_date?: string | null;
          updated_at?: string;
        };
      };
      invoice_items: {
        Row: {
          id: number;
          invoice_id: number;
          product_id: number;
          quantity: number;
          price: number;
          gst_rate: number;
          gst_amount: number;
          total: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: number;
          invoice_id: number;
          product_id: number;
          quantity: number;
          price: number;
          gst_rate: number;
          gst_amount: number;
          total: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: number;
          invoice_id?: number;
          product_id?: number;
          quantity?: number;
          price?: number;
          gst_rate?: number;
          gst_amount?: number;
          total?: number;
          updated_at?: string;
        };
      };
    };
  };
}