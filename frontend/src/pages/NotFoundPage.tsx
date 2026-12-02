import { Link, useLocation } from "react-router-dom";
import { Seo } from "../components/Seo";

export function NotFoundPage({ project = false }: { project?: boolean }) {
  const { pathname } = useLocation();
  const title = project ? "Project not found" : "Page not found";
  const description = project
    ? "This case study may have moved. Browse the current projects to find it."
    : "This page may have moved. You can continue from the portfolio homepage.";

  return (
    <section className="container-shell flex min-h-[60vh] flex-col items-start justify-center gap-5 py-16">
      <Seo title={`${title} — Danish MD`} description={description} path={pathname} noIndex />
      <h1 className="text-4xl font-bold text-white sm:text-6xl">{title}</h1>
      <p className="text-muted">{description}</p>
      <Link to={project ? "/projects" : "/"} className="rounded-full bg-mist px-5 py-3 font-semibold text-ink">
        {project ? "Browse projects" : "Back to portfolio"}
      </Link>
    </section>
  );
}
