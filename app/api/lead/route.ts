import { NextResponse } from "next/server";
import { validateAndNormalizeLead } from "@/lib/validation";
import { sendTelegramMessage, formatLeadMessage } from "@/lib/telegram";
import { checkRateLimit } from "@/lib/rate-limit";

function isJunk(data: { tiktok: string; instagram: string; telegram: string }): boolean {
  const combined = `${data.tiktok}${data.instagram}${data.telegram}`.trim();
  if (combined.length < 6) return true;
  const same = data.tiktok === data.instagram && data.instagram === data.telegram;
  if (same && combined.length < 12) return true;
  return false;
}

export async function POST(req: Request) {
  if (!checkRateLimit(req)) {
    return NextResponse.json(
      { ok: false, errors: { _form: "Too many requests. Please wait a minute." } },
      { status: 429 }
    );
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return NextResponse.json(
      { ok: false, errors: { _form: "Service temporarily unavailable." } },
      { status: 500 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, errors: { _form: "Invalid request format." } },
      { status: 400 }
    );
  }

  const result = validateAndNormalizeLead(body);

  if (!result.success) {
    return NextResponse.json({ ok: false, errors: result.errors }, { status: 400 });
  }

  const { data } = result;

  if (data.honeypot && data.honeypot.length > 0) {
    return NextResponse.json({ ok: true });
  }

  if (isJunk(data)) {
    return NextResponse.json({ ok: true });
  }

  const text = formatLeadMessage({
    firstName: data.firstName,
    lastName: data.lastName,
    title: data.title,
    relationship: data.relationship,
    email: data.email,
    phone: data.phone,
    tiktok: data.tiktok,
    instagram: data.instagram,
    telegram: data.telegram,
  });

  const send = await sendTelegramMessage(token, chatId, text);

  if (!send.ok) {
    return NextResponse.json(
      { ok: false, errors: { _form: "Failed to submit. Please try again later." } },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
