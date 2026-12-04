import Link from "next/link";
import { Monograma } from "@/components/Monograma";

export const metadata = { title: "Página não encontrada" };

export default function NaoEncontrada() {
  return (
    <section className="bg-superficie px-4 py-24 text-center">
      <Monograma className="mx-auto size-24" />
      <h1 className="mt-6 font-serif text-4xl font-medium sm:text-5xl">Esta página não está aqui</h1>
      <p className="mt-4 font-light">A peça pode ter saído do mostruário ou o endereço mudou.</p>
      <Link
        prefetch={false}
        href="/"
        className="mt-8 inline-block rounded-sm bg-tinta px-8 py-3.5 text-sm tracking-wider text-fundo uppercase transition hover:bg-tinta-forte"
      >
        Voltar ao início
      </Link>
    </section>
  );
}
