"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { setLoggedIn } from "@/lib/storage";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@demo.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim().toLowerCase() === "admin@demo.com" && password === "password123") {
      setLoggedIn(true);
      router.push("/dashboard");
      return;
    }
    setError("Invalid demo credentials. Use admin@demo.com / password123.");
  };

  return (
    <form className="card p-6 md:p-8" onSubmit={handleSubmit}>
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">Admin Login</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">Manage your store from one clean dashboard.</h1>
        <p className="mt-3 text-slate-500">Demo credentials are pre-filled, so clients can quickly test the full dashboard flow.</p>
      </div>

      <label className="block text-sm font-semibold text-slate-700" htmlFor="email">Email Address</label>
      <input className="input-field mt-2" id="email" onChange={(event) => setEmail(event.target.value)} type="email" value={email} />

      <label className="mt-5 block text-sm font-semibold text-slate-700" htmlFor="password">Password</label>
      <input className="input-field mt-2" id="password" onChange={(event) => setPassword(event.target.value)} type="password" value={password} />

      {error && <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{error}</p>}

      <button className="btn-primary mt-7 w-full" type="submit">Login to Dashboard</button>

      <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
        <p><strong>Email:</strong> admin@demo.com</p>
        <p><strong>Password:</strong> password123</p>
      </div>
    </form>
  );
}
