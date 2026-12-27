import fs from "node:fs/promises";
import path from "node:path";

export async function limparSessao(diretorio: string) {
  let arquivos: string[];
  try {
    arquivos = await fs.readdir(diretorio);
  } catch (erro) {
    if ((erro as NodeJS.ErrnoException).code === "ENOENT") return;
    throw erro;
  }
  await Promise.all(arquivos.map((arquivo) => fs.rm(path.join(diretorio, arquivo), { recursive: true, force: true })));
}
