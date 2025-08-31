export function cn(...args: Array<string | false | null | undefined>) {
  return args.filter(Boolean).join(" ");
}

export const formatPhone = (v: string) =>
  v.replace(/[^\d]/g, "").replace(/(\d{2,4})(\d{2,4})(\d{4})/, "$1-$2-$3");

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
