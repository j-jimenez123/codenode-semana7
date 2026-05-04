import Link from "next/link";
import { getProyecto } from "../../../lib/wordpress";

export default async function ProyectoDetallePage({ params }) {
  const { slug } = await params;
  const proyecto = await getProyecto(slug);

  if (!proyecto) {
    return (
      <>
        <h1>Proyecto no encontrado</h1>
        <p>No se ha podido cargar este proyecto desde WordPress.</p>
        <Link href="/proyectos">Volver a proyectos</Link>
      </>
    );
  }

  return (
    <>
      <h1>{proyecto.titulo}</h1>
      <p>{proyecto.descripcion}</p>
      <Link href="/proyectos">Volver a proyectos</Link>
    </>
  );
}
