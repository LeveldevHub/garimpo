import assert from "node:assert/strict";
import { assinaturaEmail } from "../src/lib/email-assinatura";

process.env.EMAIL_ASSINATURA_NOME = "<script>";
process.env.EMAIL_RODAPE_WHATSAPP = "";
const semWhatsapp = assinaturaEmail("Leveldev");
assert.ok(semWhatsapp.includes("&lt;script&gt;"));
assert.ok(!semWhatsapp.includes("<script>"));
assert.ok(!semWhatsapp.includes("WHATSAPP"));
assert.ok(!semWhatsapp.includes("Estúdio de tecnologia brasileiro"));
process.env.EMAIL_RODAPE_WHATSAPP = "(62) 99999-9999";
assert.ok(assinaturaEmail("Leveldev").includes("https://wa.me/5562999999999"));
