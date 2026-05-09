import { LoadingScreen } from "@/components/ui/LoadingSpinner";
import NotFound from "@/pages/NotFound";
import { Outlet, createRootRoute, createRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const Home = lazy(() => import("@/pages/Home"));
const Services = lazy(() => import("@/pages/Services"));
const Book = lazy(() => import("@/pages/Book"));
const Appointments = lazy(() => import("@/pages/Appointments"));
const Admin = lazy(() => import("@/pages/Admin"));

const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<LoadingScreen />}>
      <Outlet />
    </Suspense>
  ),
  notFoundComponent: NotFound,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: Services,
});

const bookRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/book",
  component: Book,
});

const appointmentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/appointments",
  component: Appointments,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: Admin,
});

export const routeTree = rootRoute.addChildren([
  homeRoute,
  servicesRoute,
  bookRoute,
  appointmentsRoute,
  adminRoute,
]);
