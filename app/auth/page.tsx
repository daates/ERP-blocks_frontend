"use client";

import React from "react";
import LoginForm from "@/components/auth/LoginForm";
import RegisterForm from "@/components/auth/RegisterForm";
import { useSearchParams, useRouter } from "next/navigation";

export default function AuthPage() {
  const search = useSearchParams();
  const router = useRouter();
  const tab = (search.get("tab") || "login") as "login" | "register";

  const switchTab = (next: "login" | "register") => {
    const url = new URL(window.location.href);
    url.searchParams.set("tab", next);
    router.replace(url.toString());
  };

  return (
    <div className="min-h-screen flex items-start sm:items-center justify-center px-4 bg-white text-zinc-900">
      <div className="w-full max-w-md pt-16 sm:pt-0">
        {/* Tabs like on the mock: two small buttons and a thin line */}
        <div className="mb-2 flex items-center gap-2 w-full">
          <button
            className={`rounded-sm border px-3 py-1.5 text-sm ${
              tab === "login"
                ? "bg-zinc-900 text-white border-zinc-900"
                : "border-zinc-300 hover:bg-zinc-100"
            }`}
            onClick={() => switchTab("login")}
          >
            Вход
          </button>
          <button
            className={`rounded-sm border px-3 py-1.5 text-sm ${
              tab === "register"
                ? "bg-zinc-900 text-white border-zinc-900"
                : "border-zinc-300 hover:bg-zinc-100"
            }`}
            onClick={() => switchTab("register")}
          >
            Регистрация
          </button>
          <div className="flex-1 border-b border-zinc-200" />
        </div>

        <div className="rounded-md border border-zinc-200 p-5">
          {tab === "login" ? <LoginForm /> : <RegisterForm />}
        </div>
      </div>
    </div>
  );
}
