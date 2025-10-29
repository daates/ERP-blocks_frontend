"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  validateRegisterForm,
  type RegisterForm as RegisterFormValues,
  hasErrors,
  validateLogin,
  validateEmail,
  validatePassword,
} from "@/lib/validators";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const router = useRouter();
  const { register, loading } = useAuth();
  const [values, setValues] = useState<RegisterFormValues>({
    login: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<{
    login?: string;
    email?: string;
    password?: string;
  }>({});
  const [serverError, setServerError] = useState<string | null>(null);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  };

  const onBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "login")
      setErrors((p) => ({ ...p, login: validateLogin(value) }));
    if (name === "email")
      setErrors((p) => ({ ...p, email: validateEmail(value) }));
    if (name === "password")
      setErrors((p) => ({ ...p, password: validatePassword(value) }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateRegisterForm(values);
    setErrors(errs);
    setServerError(null);
    if (hasErrors(errs)) return;
    try {
      await register(values);
      router.push("/");
    } catch (err) {
      setServerError((err as Error).message);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1 text-zinc-900">
          Логин
        </label>
        <input
          type="text"
          name="login"
          value={values.login}
          onChange={onChange}
          onBlur={onBlur}
          className={`w-full rounded-md border px-3 py-2 outline-none focus:ring-2 text-zinc-900 placeholder:text-zinc-400 ${
            errors.login
              ? "border-red-500 ring-red-200"
              : "border-zinc-300 focus:ring-zinc-200"
          }`}
          placeholder="Ваш логин"
        />
        {errors.login && (
          <p className="mt-1 text-xs text-red-600">{errors.login}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1 text-zinc-900">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={values.email}
          onChange={onChange}
          onBlur={onBlur}
          className={`w-full rounded-md border px-3 py-2 outline-none focus:ring-2 text-zinc-900 placeholder:text-zinc-400 ${
            errors.email
              ? "border-red-500 ring-red-200"
              : "border-zinc-300 focus:ring-zinc-200"
          }`}
          placeholder="you@example.com"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-600">{errors.email}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1 text-zinc-900">
          Пароль
        </label>
        <input
          type="password"
          name="password"
          value={values.password}
          onChange={onChange}
          onBlur={onBlur}
          className={`w-full rounded-md border px-3 py-2 outline-none focus:ring-2 text-zinc-900 placeholder:text-zinc-400 ${
            errors.password
              ? "border-red-500 ring-red-200"
              : "border-zinc-300 focus:ring-zinc-200"
          }`}
          placeholder="Введите пароль"
        />
        {errors.password && (
          <p className="mt-1 text-xs text-red-600">{errors.password}</p>
        )}
      </div>

      {serverError && <div className="text-sm text-red-600">{serverError}</div>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-md bg-zinc-900 text-white py-2.5 hover:bg-zinc-800 disabled:opacity-60"
      >
        Зарегистрироваться
      </button>
    </form>
  );
}
