import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { Route } from "./+types/root";
import "./app.css"; // Importación normal

// 1. Necesitas exportar los links para que React Router los cargue
export const links: Route.LinksFunction = () => [
  { rel: "stylesheet", href: "/app.css" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* 2. Asegúrate de tener estos componentes aquí */}
        <Meta />
        <Links /> 
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}