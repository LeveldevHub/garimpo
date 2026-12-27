/** Publicação em canal (@newsletter) ou grupo (@g.us). Conversa privada nunca passa por aqui. */
export const ehDestinoPublico = (jid: string) => /^[\w.-]+@(newsletter|g\.us)$/.test(jid);

type Participante = { id: string; lid?: string; phoneNumber?: string; admin?: string | null };
type Grupo = { id: string; subject: string; participants: Participante[]; isCommunity?: boolean; isCommunityAnnounce?: boolean; linkedParent?: string };

/** Grupos e comunidades em que o número conectado é admin. */
export function gruposAdmin(grupos: Record<string, Grupo>, meusIds: string[]) {
  const eu = new Set(meusIds.filter(Boolean));
  return Object.values(grupos)
    .filter((g) => g.participants.some((p) => p.admin && [p.id, p.lid, p.phoneNumber].some((x) => x && eu.has(x))))
    .map((g) => ({
      jid: g.id,
      nome: g.subject,
      tipo: g.isCommunityAnnounce ? "avisos da comunidade" : g.isCommunity ? "comunidade" : "grupo",
      comunidade: g.linkedParent ?? null,
    }));
}
