-- Execute no SQL Editor do Supabase depois de criar o projeto.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null check (role in ('owner','employee')) default 'employee',
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  description text not null,
  brand text,
  quantity numeric(14,3) not null default 0 check (quantity >= 0),
  cost_price numeric(14,2) not null default 0,
  sale_price numeric(14,2) not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id),
  movement_type text not null check (movement_type in ('purchase','sale','adjustment','return')),
  quantity numeric(14,3) not null check (quantity > 0),
  unit_cost numeric(14,2),
  source_document_id uuid,
  notes text,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  document_type text not null check (document_type in ('invoice','boleto','receipt','agreement','other')),
  original_filename text not null,
  storage_path text not null,
  status text not null default 'uploaded' check (status in ('uploaded','review','confirmed','rejected')),
  extracted_data jsonb not null default '{}'::jsonb,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.financial_entries (
  id uuid primary key default gen_random_uuid(),
  entry_type text not null check (entry_type in ('payable','receivable','expense','income')),
  description text not null,
  counterparty text,
  amount numeric(14,2) not null check (amount >= 0),
  due_date date,
  paid_at timestamptz,
  status text not null default 'pending' check (status in ('pending','paid','cancelled')),
  document_id uuid references public.documents(id),
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.sales (
  id uuid primary key default gen_random_uuid(),
  channel text not null check (channel in ('counter','whatsapp')),
  total numeric(14,2) not null default 0,
  payment_method text,
  notes text,
  sold_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.sale_items (
  id uuid primary key default gen_random_uuid(),
  sale_id uuid not null references public.sales(id) on delete cascade,
  product_id uuid not null references public.products(id),
  quantity numeric(14,3) not null check (quantity > 0),
  unit_price numeric(14,2) not null check (unit_price >= 0),
  unit_cost numeric(14,2) not null default 0
);

create table if not exists public.agreements (
  id uuid primary key default gen_random_uuid(),
  counterparty text not null,
  agreed_amount numeric(14,2),
  installments integer,
  next_due_date date,
  notes text not null default '',
  document_id uuid references public.documents(id),
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

-- Storage bucket privado: crie um bucket chamado "business-documents" no painel Storage.
-- Ative RLS e políticas antes de usar com dados reais. Não deixe documentos financeiros públicos.
