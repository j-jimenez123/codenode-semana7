const API_URL =
  "http://localhost:8080/wordpress/?rest_route=/wp/v2/reserva&_fields=slug,title,descripcion_reserva,excerpt";

function limpiarHtml(texto = "") {
  return texto.replace(/<[^>]*>/g, "").trim();
}

export async function getProyectos() {
  try {
    const respuesta = await fetch(API_URL, {
      cache: "no-store",
    });

    if (!respuesta.ok) {
      throw new Error("No carga WordPress");
    }

    const datos = await respuesta.json();

    return datos.map((item) => ({
      slug: item.slug,
      titulo: item.title?.rendered || "Proyecto sin titulo",
      descripcion:
        item.descripcion_reserva ||
        limpiarHtml(item.excerpt?.rendered) ||
        "Sin descripcion",
    }));
  } catch (error) {
    return [];
  }
}

export async function getProyecto(slug) {
  const proyectos = await getProyectos();
  return proyectos.find((proyecto) => proyecto.slug === slug);
}
