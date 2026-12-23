export type ContactPayload = {
  name: string;
  email: string;
  message: string;
  company?: string;
};

export async function sendContactMessage(payload: ContactPayload) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  let data: { error?: string } = {};
  try {
    data = (await res.json()) as { error?: string };
  } catch {
    throw new Error("Failed to send message");
  }

  if (!res.ok) {
    throw new Error(data.error || "Failed to send message");
  }

  return data;
}
