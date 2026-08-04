import nodemailer from "nodemailer";

import { ensureServerEnv, requiredServerEnv } from "@/lib/server-env";

export const runtime = "nodejs";

type Payload = {
  name: string;
  email?: string;
  companyStatus?: string;
  region?: string;
  role: string;
  contact?: string;
  message: string;
  consent?: boolean;
  company?: string;
  locale?: string;
};

type RateEntry = { count: number; resetAt: number };

const rateLimitWindowMs = 10 * 60 * 1000;
const rateLimitMax = 5;
const rateLimitStore = new Map<string, RateEntry>();

function getClientIp(req: Request) {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);
  if (!entry || entry.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + rateLimitWindowMs });
    return false;
  }
  if (entry.count >= rateLimitMax) return true;
  entry.count += 1;
  return false;
}

export async function POST(req: Request) {
  let sendFailedMessage = "Ошибка отправки. Попробуйте позже.";

  try {
    ensureServerEnv();

    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return Response.json(
        { error: "Слишком много запросов. Попробуйте позже." },
        { status: 429 }
      );
    }

    let body: Payload;
    try {
      body = (await req.json()) as Payload;
    } catch {
      return Response.json({ error: "Некорректные данные" }, { status: 400 });
    }

    const isRu = body.locale !== "en";
    const messages = isRu
      ? {
          rateLimit: "Слишком много запросов. Попробуйте позже.",
          invalidData: "Некорректные данные",
          name: "Введите имя",
          companyStatus: "Укажите компанию или статус",
          region: "Укажите регион",
          contact: "Укажите телефон или email",
          message: "Добавьте комментарий",
          consent: "Нужно согласие на обработку данных",
          longMessage: "Сообщение слишком длинное",
          sendFailed: "Ошибка отправки. Попробуйте позже.",
          fallbackRegion: "Не указан",
          roleNotSpecified: "роль не указана",
          subjectPrefix: "Заявка с сайта ICIA",
          nameLabel: "Имя",
          companyStatusLabel: "Компания / статус",
          regionLabel: "Регион",
          roleLabel: "Роль",
          contactLabel: "Контакт",
          consentLabel: "Согласие на обработку данных",
          yes: "Да",
          no: "Нет",
          commentLabel: "Комментарий"
        }
      : {
          rateLimit: "Too many requests. Please try again later.",
          invalidData: "Invalid data",
          name: "Enter your name",
          companyStatus: "Specify your company or status",
          region: "Specify your region",
          contact: "Specify a phone number or email",
          message: "Add a comment",
          consent: "Consent to data processing is required",
          longMessage: "Message is too long",
          sendFailed: "Sending failed. Please try again later.",
          fallbackRegion: "Not specified",
          roleNotSpecified: "role not specified",
          subjectPrefix: "ICIA website request",
          nameLabel: "Name",
          companyStatusLabel: "Company / status",
          regionLabel: "Region",
          roleLabel: "Role",
          contactLabel: "Contact",
          consentLabel: "Data processing consent",
          yes: "Yes",
          no: "No",
          commentLabel: "Comment"
        };
    sendFailedMessage = messages.sendFailed;

    if (body.company) {
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }

    const name = (body.name ?? "").trim();
    const companyStatus = (body.companyStatus ?? body.role ?? "").trim();
    const region = (body.region ?? messages.fallbackRegion).trim();
    const role = (body.role ?? "").trim();
    const contact = (body.contact ?? body.email ?? "").trim();
    const message = (body.message ?? "").trim();
    const consent = body.consent ?? true;
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);

    if (!name) return Response.json({ error: messages.name }, { status: 400 });
    if (!companyStatus) {
      return Response.json({ error: messages.companyStatus }, { status: 400 });
    }
    if (!region) return Response.json({ error: messages.region }, { status: 400 });
    if (!contact) {
      return Response.json({ error: messages.contact }, { status: 400 });
    }
    if (!message) return Response.json({ error: messages.message }, { status: 400 });
    if (!consent) {
      return Response.json({ error: messages.consent }, { status: 400 });
    }
    if (message.length > 4000) {
      return Response.json({ error: messages.longMessage }, { status: 400 });
    }

    const host = requiredServerEnv("CONTACT_EMAIL_HOST");
    const port = Number(requiredServerEnv("CONTACT_EMAIL_PORT"));
    const user = requiredServerEnv("CONTACT_EMAIL_USER");
    const pass = requiredServerEnv("CONTACT_EMAIL_PASS");
    const secure = process.env.CONTACT_EMAIL_SECURE === "true";
    const from = requiredServerEnv("CONTACT_EMAIL_FROM");
    const to = requiredServerEnv("CONTACT_EMAIL_TO");

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass }
    });

    const subject = `${messages.subjectPrefix} - ${name} (${role || messages.roleNotSpecified})`;

    const text = [
      `${messages.nameLabel}: ${name}`,
      `${messages.companyStatusLabel}: ${companyStatus || "-"}`,
      `${messages.regionLabel}: ${region || "-"}`,
      `${messages.roleLabel}: ${role || "-"}`,
      `${messages.contactLabel}: ${contact || "-"}`,
      `${messages.consentLabel}: ${consent ? messages.yes : messages.no}`,
      "",
      `${messages.commentLabel}:`,
      message
    ].join("\n");

    await transporter.sendMail({
      from,
      to,
      subject,
      text,
      replyTo: isEmail ? contact : undefined
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form submission failed", error);
    return Response.json({ error: sendFailedMessage }, { status: 500 });
  }
}
