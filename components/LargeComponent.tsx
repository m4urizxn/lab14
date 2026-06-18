export default function LargeComponent() {
  return (
    <section className="mt-10 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-zinc-950">
        Componente cargado dinamicamente
      </h2>
      <p className="mt-3 text-zinc-600">
        Este contenido se carga con lazy loading usando next/dynamic y ssr:
        false.
      </p>
    </section>
  );
}
