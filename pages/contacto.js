import Head from "next/head";

export default function Contacto() {
  return (
    <>
      <Head>
        <title>Mi Sitio Optimizado - Contacto</title>
        <meta
          name="description"
          content="Contáctanos para más información."
        />
        <meta
          name="keywords"
          content="contacto, soporte, información"
        />
        <meta property="og:title" content="Mi Sitio - Contacto" />
        <meta
          property="og:description"
          content="Ponte en contacto con nosotros."
        />
        <meta property="og:type" content="website" />
      </Head>

      <h1>Contacto</h1>
      <p>Escríbenos para resolver tus dudas.</p>
    </>
  );
}