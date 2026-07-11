"use client";

import { initialDashboardState } from "./data";
import type { Coupon, Customer, DashboardState, Order, Product, StoreSettings } from "./types";

const STORAGE_KEY = "ecommerce-admin-dashboard-state";
const AUTH_KEY = "ecommerce-admin-dashboard-auth";

function isBrowser() {
  return typeof window !== "undefined";
}

export function getDashboardState(): DashboardState {
  if (!isBrowser()) return initialDashboardState;

  const savedState = window.localStorage.getItem(STORAGE_KEY);
  if (!savedState) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialDashboardState));
    return initialDashboardState;
  }

  try {
    return JSON.parse(savedState) as DashboardState;
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialDashboardState));
    return initialDashboardState;
  }
}

export function saveDashboardState(state: DashboardState) {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetDashboardState() {
  if (!isBrowser()) return initialDashboardState;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialDashboardState));
  return initialDashboardState;
}

export function upsertProduct(product: Product) {
  const state = getDashboardState();
  const exists = state.products.some((item) => item.id === product.id);
  const products = exists ? state.products.map((item) => (item.id === product.id ? product : item)) : [product, ...state.products];
  saveDashboardState({ ...state, products });
}

export function deleteProduct(productId: string) {
  const state = getDashboardState();
  saveDashboardState({ ...state, products: state.products.filter((product) => product.id !== productId) });
}

export function updateOrder(order: Order) {
  const state = getDashboardState();
  saveDashboardState({ ...state, orders: state.orders.map((item) => (item.id === order.id ? order : item)) });
}

export function upsertCustomer(customer: Customer) {
  const state = getDashboardState();
  const exists = state.customers.some((item) => item.id === customer.id);
  const customers = exists ? state.customers.map((item) => (item.id === customer.id ? customer : item)) : [customer, ...state.customers];
  saveDashboardState({ ...state, customers });
}

export function upsertCoupon(coupon: Coupon) {
  const state = getDashboardState();
  const exists = state.coupons.some((item) => item.id === coupon.id);
  const coupons = exists ? state.coupons.map((item) => (item.id === coupon.id ? coupon : item)) : [coupon, ...state.coupons];
  saveDashboardState({ ...state, coupons });
}

export function saveSettings(settings: StoreSettings) {
  const state = getDashboardState();
  saveDashboardState({ ...state, settings });
}

export function isLoggedIn() {
  if (!isBrowser()) return false;
  return window.localStorage.getItem(AUTH_KEY) === "true";
}

export function setLoggedIn(value: boolean) {
  if (!isBrowser()) return;
  if (value) window.localStorage.setItem(AUTH_KEY, "true");
  else window.localStorage.removeItem(AUTH_KEY);
}
