import Image from "next/image";
import DynamicLargeComponent from "../components/DynamicLargeComponent";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 py-16 font-sans text-zinc-950">
      <main className="w-full max-w-3xl">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-zinc-500">
          SEO en Next.js
        </p>
        <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
          Bienvenido a mi pagina optimizada
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
          Aprende como mejorar el rendimiento y SEO en Next.js con metadata,
          rutas indexables y un sitemap XML disponible para buscadores.
        </p>
        <Image
          className="mt-10 h-auto w-full rounded-lg"
          src="/images/seo-image.png"
          width={800}
          height={400}
          alt="Ejemplo de imagen optimizada"
          priority
        />
        <DynamicLargeComponent />
      </main>
    </div>
  );
}
