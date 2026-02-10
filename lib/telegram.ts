const TELEGRAM_API = "https://api.telegram.org/bot";

export async function sendTelegramMessage(
  token: string,
  chatId: string,
  text: string
): Promise<{ ok: boolean; error?: string }> {
  const url = `${TELEGRAM_API}${token}/sendMessage`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: undefined,
    }),
  });

  const data = (await res.json()) as { ok: boolean; description?: string };
  if (!data.ok) {
    return { ok: false, error: data.description ?? "Unknown error" };
  }
  return { ok: true };
}

export function formatLeadMessage(data: {
  firstName: string;
  lastName: string;
  title?: string;
  relationship: string;
  email: string;
  phone: string;
  tiktok: string;
  instagram: string;
  telegram: string;
}): string {
  const lines = [
    "New Lead",
    "",
    `First Name: ${data.firstName}`,
    `Last Name: ${data.lastName}`,
    `Title: ${data.title?.trim() || "—"}`,
    `Relationship: ${data.relationship}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    "",
    `TikTok: @${data.tiktok}`,
    `Instagram: @${data.instagram}`,
    `Telegram: @${data.telegram}`,
    "",
    `Date: ${new Date().toISOString()}`,
  ];
  return lines.join("\n");
}
