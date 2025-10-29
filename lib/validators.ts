export type FieldErrors<T extends Record<string, unknown>> = {
  [K in keyof T]?: string;
};

export const isEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

export const hasLetter = (v: string) => /[A-Za-zА-Яа-я]/.test(v);
export const hasDigit = (v: string) => /\d/.test(v);

export function validateLogin(value: string): string | undefined {
  const v = value?.trim() ?? "";
  if (!v) return "Введите логин";
  if (v.length < 3) return "Минимум 3 символа";
  if (v.length > 20) return "Максимум 20 символов";
  return undefined;
}

export function validateEmail(value: string): string | undefined {
  const v = value?.trim() ?? "";
  if (!v) return "Введите email";
  if (!isEmail(v)) return "Неверный формат email";
  return undefined;
}

export function validatePassword(value: string): string | undefined {
  const v = value ?? "";
  if (!v) return "Введите пароль";
  if (v.length < 8) return "Минимум 8 символов";
  if (!hasLetter(v) || !hasDigit(v))
    return "Пароль должен содержать букву и цифру";
  return undefined;
}

export type LoginForm = { email: string; password: string };
export type RegisterForm = { login: string; email: string; password: string };

// Доп. вариант для UX: разрешить вводить логин ИЛИ email в одном поле
export function validateLoginOrEmail(value: string): string | undefined {
  const v = value?.trim() ?? "";
  if (!v) return "Введите логин или email";
  if (isEmail(v)) return undefined;
  // не email — проверяем как логин
  return validateLogin(v);
}

export function validateLoginForm(values: LoginForm): FieldErrors<LoginForm> {
  return {
    email: validateEmail(values.email),
    password: validatePassword(values.password),
  };
}

export function validateRegisterForm(
  values: RegisterForm
): FieldErrors<RegisterForm> {
  return {
    login: validateLogin(values.login),
    email: validateEmail(values.email),
    password: validatePassword(values.password),
  };
}

export function hasErrors(obj: Record<string, unknown>): boolean {
  return Object.values(obj).some(Boolean);
}
