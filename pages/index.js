import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>Mi Sitio Optimizado - Home</title>
        <meta
          name="description"
          content="Bienvenido a la página principal optimizada para SEO."
        />
        <meta
          name="keywords"
          content="Next.js, SEO, optimización web, inicio"
        />
        <meta property="og:title" content="Mi Sitio - Home" />
        <meta
          property="og:description"
          content="Aprende SEO y optimización web con Next.js."
        />
        <meta property="og:type" content="website" />
      </Head>

      <h1>Bienvenido a Home</h1>
      <p>Esta es la página principal.</p>
    </>
  );
}