"use server";

export async function sendContact(formData: FormData) {
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const message = String(formData.get("message") ?? "");

  if (!email || !message) {
    return;
  }

  console.log("New portfolio contact", {
    name,
    email,
    message,
  });

  // Integrate your email provider or database here when ready.
}
