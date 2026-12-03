import { site } from "@/config/site";

export const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function parcelado(valor: number) {
  const parcelas = valor >= site.valorParaParcelasMax ? site.parcelasMax : site.parcelasMenor;
  return `em até ${parcelas}x de ${moeda.format(valor / parcelas)} sem juros`;
}
