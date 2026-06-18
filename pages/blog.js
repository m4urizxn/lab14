import Head from "next/head";

export default function Blog() {
  return (
    <>
      <Head>
        <title>Mi Sitio Optimizado - Blog</title>
        <meta
          name="description"
          content="Lee artículos sobre desarrollo web y SEO."
        />
        <meta
          name="keywords"
          content="blog, Next.js, SEO, desarrollo web"
        />
        <meta property="og:title" content="Mi Sitio - Blog" />
        <meta
          property="og:description"
          content="Explora artículos y consejos sobre programación."
        />
        <meta property="og:type" content="article" />
      </Head>

      <h1>Blog</h1>
      <p>Aquí encontrarás artículos sobre tecnología.</p>
    </>
  );
}