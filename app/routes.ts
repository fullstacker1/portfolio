import { type RouteConfig, index,  layout,  route } from "@react-router/dev/routes";

export default [
    layout("./layouts/mainLayout.tsx", [
        index("routes/home.tsx"),
        route("about", "routes/about.tsx"),
        route("projects", "routes/projects.tsx"),
        route("contact", "routes/contact.tsx"),
        route("books", "routes/books.tsx"),
        route("*", "routes/not-found.tsx"),
    ]),



] satisfies RouteConfig;
