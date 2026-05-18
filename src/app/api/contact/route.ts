import nodemailer from "nodemailer";

import { ensureServerEnv, requiredServerEnv } from "@/lib/server-env";

export const runtime = "nodejs"; // важно, чтобы не пыталось в edge

type Payload = {
  name: string;
  companyStatus?: string;
  region?: string;
  role: string;
  contact: string;
  message: string;
  consent?: boolean;
  company?: string;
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

    if (body.company) {
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }

    const name = (body.name ?? "").trim();
    const companyStatus = (body.companyStatus ?? "").trim();
    const region = (body.region ?? "").trim();
    const role = (body.role ?? "").trim();
    const contact = (body.contact ?? "").trim();
    const message = (body.message ?? "").trim();
    const consent = Boolean(body.consent);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);

    if (!name) return Response.json({ error: "Введите имя" }, { status: 400 });
    if (!companyStatus) {
      return Response.json({ error: "Укажите компанию или статус" }, { status: 400 });
    }
    if (!region) return Response.json({ error: "Укажите регион" }, { status: 400 });
    if (!contact) {
      return Response.json({ error: "Укажите телефон или email" }, { status: 400 });
    }
    if (!message) return Response.json({ error: "Добавьте комментарий" }, { status: 400 });
    if (!consent) {
      return Response.json({ error: "Нужно согласие на обработку данных" }, { status: 400 });
    }
    if (message.length > 4000) {
      return Response.json({ error: "Сообщение слишком длинное" }, { status: 400 });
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

    const subject = `Заявка с сайта ICIA — ${name} (${role || "роль не указана"})`;

    const text = [
      `Имя: ${name}`,
      `Компания / статус: ${companyStatus || "-"}`,
      `Регион: ${region || "-"}`,
      `Роль: ${role || "-"}`,
      `Контакт: ${contact || "-"}`,
      `Согласие на обработку данных: ${consent ? "Да" : "Нет"}`,
      "",
      "Комментарий:",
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
    return Response.json({ error: "Ошибка отправки. Попробуйте позже." }, { status: 500 });
  }
}
