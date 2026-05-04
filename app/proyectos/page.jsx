import Link from "next/link";
import { getProyectos } from "../../lib/wordpress";

export default async function ProyectosPage() {
  const proyectos = await getProyectos();

  return (
    <>
      <h1>Proyectos WordPress</h1>
      <p>Estos proyectos se cargan desde WordPress con la API REST.</p>

      {proyectos.length === 0 ? (
        <div className="aviso">
          No se han podido cargar proyectos. Puede ser que WordPress este apagado.
        </div>
      ) : (
        <section className="lista">
          {proyectos.map((proyecto) => (
            <article className="card" key={proyecto.slug}>
              <h2>{proyecto.titulo}</h2>
              <p>{proyecto.descripcion}</p>
              <Link href={`/proyectos/${proyecto.slug}`}>Ver detalle</Link>
            </article>
          ))}
        </section>
      )}
    </>
  );
}
