export const appName = process.env.NEXT_PUBLIC_APP_NAME || "Registrly";

export const appUrl =
  process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const privacyPolicyHref = "/privacy-policy";

export const termsOfServiceHref = "/terms-of-service";

export const helpHref = "/help";

export const footerLinks = [
  { label: "Privacy", href: privacyPolicyHref },
  { label: "Terms", href: termsOfServiceHref },
  { label: "Help", href: helpHref },
] as const;
