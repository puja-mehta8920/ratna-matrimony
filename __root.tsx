import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { DemoProvider } from "@/lib/demo-context";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="max-w-md text-center">
        <p className="font-display text-8xl font-semibold text-gold">404</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-wine-deep">This page has wandered off</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">The page you’re looking for doesn’t exist or has moved. Let’s guide you back.</p>
        <Link to="/" className="primary-button mt-7">Return home</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-4xl font-semibold text-wine-deep">This page didn’t load</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">Something went wrong. You can try again or return home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="primary-button">Try again</button>
          <a href="/" className="outline-button">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "shadiwebsite — Meaningful matches, beautiful beginnings" },
      { name: "description", content: "Discover genuine matrimonial matches through shared values, thoughtful profiles and meaningful conversation." },
      { name: "author", content: "shadiwebsite" },
      { property: "og:title", content: "shadiwebsite — Meaningful matches, beautiful beginnings" },
      { property: "og:description", content: "A premium matrimonial experience built around genuine connection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

const memberPaths = ["/dashboard", "/my-profile", "/complete-profile", "/matches", "/profiles", "/shortlisted", "/viewed", "/messages", "/settings"];

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const memberPage = memberPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`));

  return (
    <QueryClientProvider client={queryClient}>
      <DemoProvider>
        {memberPage ? <Outlet /> : <><SiteHeader /><main><Outlet /></main><SiteFooter /></>}
        <Toaster position="top-right" />
      </DemoProvider>
    </QueryClientProvider>
  );
}
