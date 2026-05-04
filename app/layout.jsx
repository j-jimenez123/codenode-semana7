import "./globals.css";

export const metadata = {
  title: "Gastroreservas Next",
  description: "Practica de Next.js con WordPress",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <header className="cabecera">
          <h1>Gastroreservas</h1>
          <nav>
            <ul>
              <li><a href="/">Inicio</a></li>
              <li><a href="/proyectos">Proyectos</a></li>
            </ul>
          </nav>
        </header>
        <main className="contenido">{children}</main>
        <footer className="pie">
          <p>2026 - Gastroreservas con Next.js</p>
        </footer>
      </body>
    </html>
  );
}
