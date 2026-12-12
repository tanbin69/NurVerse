"use client";
import { useState } from "react";

export default function Login() {
  const [isNew, setIsNew] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <main className="max-w-sm mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-5">{isNew ? "Create account" : "Log in"}</h1>
      <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); setMessage("Demo only: sign-in starts working when the backend is connected."); }}>
        {isNew && <input className="field" placeholder="Name" aria-label="Name" required />}
        <input className="field" type="email" placeholder="Email" aria-label="Email" required />
        <input className="field" type="password" placeholder="Password" aria-label="Password" minLength={8} required />
        <button className="btn w-full !bg-teal text-white">{isNew ? "Create account" : "Log in"}</button>
      </form>
      <p role="status" className="my-3">{message}</p>
      <button className="underline" onClick={() => setIsNew(!isNew)}>
        {isNew ? "I already have an account" : "Create a new account"}
      </button>
    </main>
  );
}
