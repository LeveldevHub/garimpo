const escapeHtml = (valor: string) => valor.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function assinaturaEmail(nomeSistema: string) {
  const slogan = process.env.EMAIL_RODAPE_SLOGAN ?? "Tecnologia em outro nível.";
  const site = process.env.EMAIL_RODAPE_SITE ?? "leveldev.com.br";
  const contato = process.env.EMAIL_RODAPE_CONTATO ?? "contato@leveldev.com.br";
  const selo = process.env.EMAIL_RODAPE_SELO ?? "Estúdio de tecnologia brasileiro";
  const whatsapp = process.env.EMAIL_RODAPE_WHATSAPP ?? "";
  const nome = process.env.EMAIL_ASSINATURA_NOME ?? "";
  const cargo = process.env.EMAIL_ASSINATURA_CARGO ?? "";
  const digitos = whatsapp.replace(/\D/g, "");
  const numero = digitos.length === 10 || digitos.length === 11 ? `55${digitos}` : digitos;
  const protocolo = /^[a-z][a-z\d+.-]*:\/\//i;
  const linha = (rotulo: string, href: string, texto: string) => `<tr><td style="padding-top:3px;font-size:12px;line-height:1.4;overflow-wrap:anywhere"><span style="color:#18a0fb;font-size:10px;font-weight:bold;letter-spacing:0.5px">${rotulo}</span> &nbsp;<a href="${escapeHtml(href)}" style="color:#1f4fe0;text-decoration:none">${escapeHtml(texto)}</a></td></tr>`;
  const marca = nomeSistema.toLowerCase() === "leveldev" ? 'level<span style="color:#1f4fe0">dev</span>' : escapeHtml(nomeSistema);

  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:520px;margin-top:32px;border-top:1px solid #e5e5e5;font-family:'Schibsted Grotesk',Helvetica,Arial,sans-serif"><tr><td style="padding-top:16px"><table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%"><tr><td valign="top" style="width:32%;padding-right:12px"><span style="font-size:20px;line-height:1.2;font-weight:800;color:#040b1f;overflow-wrap:anywhere">${marca}</span><br><span style="font-size:10px;font-weight:bold;letter-spacing:1px;color:#18a0fb">ESTÚDIO DE TECNOLOGIA</span></td><td width="3" style="width:3px;background-color:#1f4fe0;font-size:0;line-height:0">&nbsp;</td><td valign="top" style="padding-left:14px"><table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;font-family:'Schibsted Grotesk',Helvetica,Arial,sans-serif">${nome ? `<tr><td style="font-size:14px;font-weight:bold;color:#040b1f">${escapeHtml(nome)}</td></tr>` : ""}${cargo ? `<tr><td style="font-size:12px;color:#5b6478">${escapeHtml(cargo)}</td></tr>` : ""}${slogan ? `<tr><td style="padding:4px 0;color:#5b6478;font-size:12px;font-style:italic">${escapeHtml(slogan)}</td></tr>` : ""}${site ? linha("SITE", protocolo.test(site) ? site : `https://${site}`, site.replace(protocolo, "")) : ""}${contato ? linha("E-MAIL", `mailto:${contato}`, contato) : ""}${whatsapp ? linha("WHATSAPP", `https://wa.me/${numero}`, whatsapp) : ""}</table></td></tr></table>${selo ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;font-family:'Schibsted Grotesk',Helvetica,Arial,sans-serif"><tr><td style="padding-top:14px;font-size:11px;color:#8a93a6">${escapeHtml(selo)}</td></tr></table>` : ""}</td></tr></table>`;
}
