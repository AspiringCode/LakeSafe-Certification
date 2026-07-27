type In = { email?: string; password?: string; name?: string; ageConfirmed?: boolean };
type Out =
  | { ok: true; value: { email: string; password: string; name: string } }
  | { ok: false; error: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateStudentRegistration(input: In): Out {
  if (input.ageConfirmed !== true) {
    return { ok: false, error: "You must confirm you are 14 or older to register" };
  }
  const email = (input.email ?? "").trim().toLowerCase();
  const password = input.password ?? "";
  const name = (input.name ?? "").trim();
  if (!EMAIL.test(email)) return { ok: false, error: "Enter a valid email address" };
  if (password.length < 8) return { ok: false, error: "Password must be at least 8 characters" };
  if (name.length === 0) return { ok: false, error: "Name is required" };
  return { ok: true, value: { email, password, name } };
}
