/**
 * Configurações gerais do site.
 *
 * OFFERS_CHANNEL: canal de ofertas (WhatsApp ou Telegram). Enquanto for null, o convite não aparece
 * nas páginas. Quando o canal existir, preencher com o link de convite e o nome do app.
 */
export const OFFERS_CHANNEL: { url: string; app: "WhatsApp" | "Telegram" } | null = null;
