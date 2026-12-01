import Link from "next/link";
import tr from "@/content/tr";

export default function NotFound() {
  const t = tr.notFound;
  return (
    <section className="on-dark grain flex min-h-[80svh] items-center bg-wine text-ivory">
      <div className="container-x py-40">
        <p className="font-serif text-8xl text-blush italic md:text-9xl">404</p>
        <h1 className="display mt-6 text-5xl md:text-6xl">{t.title}</h1>
        <p className="mt-4 text-ivory/75">{t.text}</p>
        <Link
          href="/tr"
          className="mt-10 inline-flex min-h-12 items-center rounded-full bg-ivory px-7 text-sm font-semibold tracking-[0.16em] text-bordo uppercase"
        >
          {t.back}
        </Link>
      </div>
    </section>
  );
}
