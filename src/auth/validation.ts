type RegistrationInput = {
  email?: string;
  password?: string;
  name?: string;
  orgName?: string;
};

type RegistrationResult =
  | {
      ok: true;
      value: {
        email: string;
        password: string;
        name: string;
        orgName: string | null;
      };
    }
  | { ok: false; error: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegistration(
  input: RegistrationInput,
): RegistrationResult {
  const email = (input.email ?? "").trim().toLowerCase();
  const password = input.password ?? "";
  const name = (input.name ?? "").trim();

  if (!EMAIL.test(email)) {
    return { ok: false, error: "Enter a valid email address" };
  }
  if (password.length < 8) {
    return { ok: false, error: "Password must be at least 8 characters" };
  }
  if (name.length === 0) {
    return { ok: false, error: "Name is required" };
  }

  return {
    ok: true,
    value: {
      email,
      password,
      name,
      orgName: input.orgName?.trim() || null,
    },
  };
}
