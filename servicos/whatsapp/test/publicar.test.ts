import assert from "node:assert/strict";
import { test } from "node:test";
import { ehDestinoPublico, gruposAdmin } from "../src/publicar.ts";

test("só canal e grupo são destinos de publicação", () => {
  assert.ok(ehDestinoPublico("120363000000000000@newsletter"));
  assert.ok(ehDestinoPublico("120363000000000001@g.us"));
  assert.equal(ehDestinoPublico("5562999992501@s.whatsapp.net"), false);
  assert.equal(ehDestinoPublico("123@lid"), false);
});

test("lista só os grupos em que o número é admin", () => {
  const eu = ["556299992501@s.whatsapp.net", "999@lid"];
  const grupos = {
    a: { id: "a@g.us", subject: "Avisos", isCommunityAnnounce: true, linkedParent: "c@g.us", participants: [{ id: "999@lid", admin: "superadmin" }] },
    b: { id: "b@g.us", subject: "Outro", participants: [{ id: "999@lid", admin: null }, { id: "1@lid", admin: "admin" }] },
  };
  assert.deepEqual(gruposAdmin(grupos, eu), [{ jid: "a@g.us", nome: "Avisos", tipo: "avisos da comunidade", comunidade: "c@g.us" }]);
});
