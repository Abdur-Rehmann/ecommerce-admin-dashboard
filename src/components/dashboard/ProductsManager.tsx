"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { deleteProduct, getDashboardState, upsertProduct } from "@/lib/storage";
import type { Product, ProductStatus, StoreSettings } from "@/lib/types";
import { formatCurrency, getStockStatus, slugify } from "@/lib/utils";

type ProductFormState = {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: string;
  cost: string;
  stock: string;
  status: ProductStatus;
  featured: boolean;
  image: string;
};

const blankProduct: ProductFormState = {
  id: "",
  name: "",
  sku: "",
  category: "Electronics",
  price: "",
  cost: "",
  stock: "",
  status: "Active",
  featured: false,
  image: "📦"
};

function toForm(product: Product): ProductFormState {
  return {
    id: product.id,
    name: product.name,
    sku: product.sku,
    category: product.category,
    price: String(product.price),
    cost: String(product.cost),
    stock: String(product.stock),
    status: product.status,
    featured: product.featured,
    image: product.image
  };
}

export function ProductsManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [form, setForm] = useState<ProductFormState>(blankProduct);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const refresh = () => {
    const state = getDashboardState();
    setProducts(state.products);
    setSettings(state.settings);
  };

  useEffect(() => {
    refresh();
  }, []);

  const categories = useMemo(() => ["All", ...Array.from(new Set(products.map((product) => product.category)))], [products]);
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = `${product.name} ${product.sku} ${product.category}`.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "All" || product.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [category, products, query]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const generatedId = form.id || `PRD-${Math.floor(1000 + Math.random() * 9000)}`;
    const product: Product = {
      id: generatedId,
      name: form.name,
      sku: form.sku || slugify(form.name).toUpperCase().slice(0, 12),
      category: form.category,
      price: Number(form.price),
      cost: Number(form.cost),
      stock: Number(form.stock),
      status: form.status,
      featured: form.featured,
      image: form.image || "📦",
      createdAt: new Date().toISOString().slice(0, 10)
    };
    upsertProduct(product);
    setForm(blankProduct);
    setIsFormOpen(false);
    refresh();
  };

  const editProduct = (product: Product) => {
    setForm(toForm(product));
    setIsFormOpen(true);
  };

  const removeProduct = (productId: string) => {
    deleteProduct(productId);
    refresh();
  };

  const action = <button className="btn-primary" onClick={() => { setForm(blankProduct); setIsFormOpen(true); }} type="button">Add Product</button>;

  return (
    <>
      <PageHeader title="Products" description="Create, update, filter, and manage products for your online store." action={action} />

      {isFormOpen && (
        <section className="card mb-8 p-6">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-950">{form.id ? "Edit Product" : "Add New Product"}</h2>
              <p className="mt-1 text-sm text-slate-500">All demo product data is saved in localStorage.</p>
            </div>
            <button className="btn-secondary" onClick={() => setIsFormOpen(false)} type="button">Close</button>
          </div>

          <form className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" onSubmit={handleSubmit}>
            <input className="input-field" onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Product name" required value={form.name} />
            <input className="input-field" onChange={(event) => setForm({ ...form, sku: event.target.value })} placeholder="SKU" value={form.sku} />
            <input className="input-field" onChange={(event) => setForm({ ...form, category: event.target.value })} placeholder="Category" required value={form.category} />
            <input className="input-field" onChange={(event) => setForm({ ...form, image: event.target.value })} placeholder="Emoji/icon" value={form.image} />
            <input className="input-field" min="0" onChange={(event) => setForm({ ...form, price: event.target.value })} placeholder="Price" required type="number" value={form.price} />
            <input className="input-field" min="0" onChange={(event) => setForm({ ...form, cost: event.target.value })} placeholder="Cost" required type="number" value={form.cost} />
            <input className="input-field" min="0" onChange={(event) => setForm({ ...form, stock: event.target.value })} placeholder="Stock" required type="number" value={form.stock} />
            <select className="input-field" onChange={(event) => setForm({ ...form, status: event.target.value as ProductStatus })} value={form.status}>
              <option>Active</option>
              <option>Draft</option>
              <option>Archived</option>
            </select>
            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700">
              <input checked={form.featured} onChange={(event) => setForm({ ...form, featured: event.target.checked })} type="checkbox" /> Featured product
            </label>
            <button className="btn-primary md:col-span-2 xl:col-span-3" type="submit">Save Product</button>
          </form>
        </section>
      )}

      <section className="card overflow-hidden">
        <div className="grid gap-4 border-b border-slate-200 p-5 md:grid-cols-[1fr_220px]">
          <input className="input-field" onChange={(event) => setQuery(event.target.value)} placeholder="Search by product, SKU, or category..." value={query} />
          <select className="input-field" onChange={(event) => setCategory(event.target.value)} value={category}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="p-6"><EmptyState title="No products found" description="Try changing your search or category filter." /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Stock</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Price</th>
                  <th className="px-6 py-4 text-right">Profit</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProducts.map((product) => (
                  <tr key={product.id}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-xl">{product.image}</div>
                        <div>
                          <p className="font-bold text-slate-950">{product.name}</p>
                          <p className="text-xs font-semibold text-slate-400">{product.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{product.category}</td>
                    <td className="px-6 py-4"><StatusBadge status={getStockStatus(product, settings?.lowStockThreshold ?? 10)} /></td>
                    <td className="px-6 py-4"><StatusBadge status={product.status} /></td>
                    <td className="px-6 py-4 text-right font-bold text-slate-950">{formatCurrency(product.price, settings?.currency)}</td>
                    <td className="px-6 py-4 text-right font-bold text-emerald-600">{formatCurrency(product.price - product.cost, settings?.currency)}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="btn-secondary px-4 py-2" onClick={() => editProduct(product)} type="button">Edit</button>
                        <button className="rounded-2xl border border-rose-200 bg-white px-4 py-2 text-sm font-bold text-rose-600 hover:bg-rose-50" onClick={() => removeProduct(product.id)} type="button">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
