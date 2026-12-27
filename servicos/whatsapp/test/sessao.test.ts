import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { limparSessao } from "../src/sessao.ts";

test("limpa o conteúdo da sessão sem remover sua raiz", async () => {
  const raiz = await fs.mkdtemp(path.join(os.tmpdir(), "whatsapp-sessao-"));
  try {
    await fs.writeFile(path.join(raiz, "creds.json"), "{}");
    await fs.mkdir(path.join(raiz, "chaves"));
    await fs.writeFile(path.join(raiz, "chaves", "chave.json"), "{}");
    await limparSessao(raiz);
    assert.deepEqual(await fs.readdir(raiz), []);
    await limparSessao(path.join(raiz, "inexistente"));
    await fs.writeFile(path.join(raiz, "arquivo"), "");
    await assert.rejects(limparSessao(path.join(raiz, "arquivo")));
  } finally {
    await fs.rm(raiz, { recursive: true, force: true });
  }
});
