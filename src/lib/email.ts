import "server-only";

import { ativo, configGeral } from "@/lib/config";
import { db } from "@/lib/db";

export class EmailIndisponivel extends Error {}

export async function enviarEmail(para: string, assunto: string, html: string) {
  const r = await ativo("email");
  if (!r?.valores.apiKey) throw new EmailIndisponivel("E-mail não configurado (Conexões → E-mail).");
  const { nomeSistema } = await configGeral();
  const escapeHtml = (valor: string) => valor.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
  const slogan = process.env.EMAIL_RODAPE_SLOGAN ?? "Sites profissionais para negócios locais";
  const site = process.env.EMAIL_RODAPE_SITE ?? "leveldev.com.br";
  const contato = process.env.EMAIL_RODAPE_CONTATO ?? "contato@leveldev.com.br";
  const links = [
    site && `<a href="${escapeHtml(/^[a-z][a-z\d+.-]*:\/\//i.test(site) ? site : `https://${site}`)}" style="color:#777;text-decoration:none">${escapeHtml(site.replace(/^[a-z][a-z\d+.-]*:\/\//i, ""))}</a>`,
    contato && `<a href="mailto:${escapeHtml(contato)}" style="color:#777;text-decoration:none">${escapeHtml(contato)}</a>`,
  ].filter(Boolean).join(" · ");
  const resp = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${r.valores.apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: String(r.valores.remetente || `${nomeSistema} <onboarding@resend.dev>`),
      to: [para],
      subject: assunto,
      html: `<div style="font:15px/1.6 -apple-system,Segoe UI,sans-serif;color:#151515;max-width:520px">${html}<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-top:32px;border-top:1px solid #e5e5e5;font-family:Arial,sans-serif;font-size:13px;line-height:1.5"><tr><td style="padding-top:16px"><strong>${escapeHtml(nomeSistema)}</strong>${slogan ? `<br><span style="color:#777">${escapeHtml(slogan)}</span>` : ""}${links ? `<br><span style="color:#777">${links}</span>` : ""}</td></tr></table></div>`,
    }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!resp.ok) throw new Error(`Resend respondeu ${resp.status}: ${(await resp.text()).slice(0, 200)}`);
}

/** Aviso para todos os usuários do painel (pagamento recebido etc.). */
export async function enviarEmailAdmin(assunto: string, html: string) {
  const usuarios = await db.usuario.findMany({ select: { email: true } });
  for (const u of usuarios) await enviarEmail(u.email, assunto, html);
}
