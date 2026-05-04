import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <h1>Juan Francisco</h1>
      <p>
        Practica de Next.js conectada con WordPress. He seguido usando la idea
        de Gastroreservas de las actividades anteriores.
      </p>
      <Link className="boton" href="/proyectos">Ver proyectos</Link>
    </>
  );
}
