/** Shared by the form in the browser and the API route, so the rules match. */
export type ContactFields = { name: string; email: string; company: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export const limits = { name: 100, email: 200, company: 120, message: 4000 } as const;

export function validateContact(f: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  if (f.name.trim().length < 2) errors.name = "Enter your name.";
  else if (f.name.length > limits.name) errors.name = `Use ${limits.name} characters or fewer.`;
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(f.email.trim()) || f.email.length > limits.email)
    errors.email = "Enter an email address like name@company.com.";
  if (f.company.length > limits.company) errors.company = `Use ${limits.company} characters or fewer.`;
  if (f.message.trim().length < 10) errors.message = "Write at least 10 characters.";
  else if (f.message.length > limits.message) errors.message = `Use ${limits.message} characters or fewer.`;
  return errors;
}
