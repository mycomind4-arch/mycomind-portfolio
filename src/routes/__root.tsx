import "@mycomind/ui-components/styles.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createRootRouteWithContext,
  HeadContent,
  Link,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { appConfig } from "../app-config";
import appCss from "../styles.css?url";

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: appConfig.name },
      { name: "description", content: appConfig.description },
      { property: "og:type", content: "website" },
      { property: "og:title", content: appConfig.name },
      { property: "og:description", content: appConfig.description },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundPage,
  errorComponent: RootErrorPage,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <PortfolioShell>{children}</PortfolioShell>
        <Scripts />
      </body>
    </html>
  );
}


function PortfolioShell({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState<boolean | null>(null);

  useEffect(() => {
    setExpanded(window.localStorage.getItem("mycomind-portfolio-sidebar-expanded") === "true");
  }, []);

  useEffect(() => {
    if (expanded !== null) {
      window.localStorage.setItem("mycomind-portfolio-sidebar-expanded", String(expanded));
    }
  }, [expanded]);

  return (
    <div className="app-shell">
      <nav className={"nav-rail" + (expanded === true ? " is-expanded" : "")} aria-label="Portfolio sections">
        <a href="/" aria-label="Home"><span>✳</span><b>Home</b></a>
        <a href="/#work" aria-label="All projects"><span>▦</span><b>All projects</b></a>
        <a href="/finished" aria-label="Finished and monetized work"><span>✦</span><b>Finished &amp; monetized</b></a>
        <a href="/collections" aria-label="Books and products"><span>▤</span><b>Books &amp; products</b></a>
        <a href="/families" aria-label="Application families"><span>▧</span><b>App families</b></a>
        <a href="/systems" aria-label="Prompt systems"><span>⌘</span><b>Prompt systems</b></a>
        <a href="/foundations" aria-label="Platform foundations"><span>◈</span><b>Platform foundations</b></a>
        <button
          className="nav-rail-toggle"
          type="button"
          aria-label={expanded === true ? "Collapse sidebar" : "Keep sidebar expanded"}
          aria-pressed={expanded === true}
          onClick={() => setExpanded((value) => value !== true)}
        >
          <span>{expanded === true ? "‹" : "›"}</span><b>{expanded === true ? "Collapse sidebar" : "Keep open"}</b>
        </button>
      </nav>
      {children}
    </div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    // Gives browser automation and diagnostics a reliable hydration-ready signal.
    document.documentElement.dataset.appReady = "true";
    return () => {
      delete document.documentElement.dataset.appReady;
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}

function NotFoundPage() {
  return (
    <main className="page" role="main">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The page you requested does not exist or may have moved.</p>
      <Link to="/">Return to the home page</Link>
    </main>
  );
}

function RootErrorPage({
  error,
  reset,
}: {
  error: unknown;
  reset: () => void;
}) {
  const message =
    error instanceof Error ? error.message : String(error);

  return (
    <main className="page" role="alert">
      <p className="eyebrow">APPLICATION ERROR</p>
      <h1>Something went wrong</h1>
      <p>
        {import.meta.env.DEV
          ? message
          : "The request could not be completed. Please try again."}
      </p>
      <button type="button" onClick={reset}>
        Try again
      </button>
      <p><Link to="/">Return to the home page</Link></p>
    </main>
  );
}
