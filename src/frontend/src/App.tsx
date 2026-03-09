import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import Footer from "./components/Footer";
import Header from "./components/Header";
import WhatsAppButton from "./components/WhatsAppButton";
import BondCleaningPage from "./pages/BondCleaningPage";
import CarpetCleaningPage from "./pages/CarpetCleaningPage";
import ContactPage from "./pages/ContactPage";
import EndOfLeasePage from "./pages/EndOfLeasePage";
import HomePage from "./pages/HomePage";
import OvenCleaningPage from "./pages/OvenCleaningPage";
import WindowCleaningPage from "./pages/WindowCleaningPage";
import CarindalePage from "./pages/suburbs/CarindalePage";
import ChermsidePage from "./pages/suburbs/ChermsidePage";
import FortitudeValleyPage from "./pages/suburbs/FortitudeValleyPage";
import IndooroopillyPage from "./pages/suburbs/IndooroopillyPage";
import MountGravattPage from "./pages/suburbs/MountGravattPage";
import NewsteadPage from "./pages/suburbs/NewsteadPage";
import PaddingtonPage from "./pages/suburbs/PaddingtonPage";
import SouthBrisbanePage from "./pages/suburbs/SouthBrisbanePage";
import ToowongPage from "./pages/suburbs/ToowongPage";
import WoolloongabbaPage from "./pages/suburbs/WoolloongabbaPage";

const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <Toaster />
    </div>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const bondCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bond-cleaning",
  component: BondCleaningPage,
});
const endOfLeaseRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/end-of-lease-cleaning",
  component: EndOfLeasePage,
});
const carpetRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/carpet-cleaning",
  component: CarpetCleaningPage,
});
const ovenRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/oven-cleaning",
  component: OvenCleaningPage,
});
const windowRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/window-cleaning",
  component: WindowCleaningPage,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});
const paddingtonRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bond-cleaning-paddington",
  component: PaddingtonPage,
});
const fortitudeValleyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bond-cleaning-fortitude-valley",
  component: FortitudeValleyPage,
});
const southBrisbaneRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bond-cleaning-south-brisbane",
  component: SouthBrisbanePage,
});
const newsteadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bond-cleaning-newstead",
  component: NewsteadPage,
});
const chermside = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bond-cleaning-chermside",
  component: ChermsidePage,
});
const mountGravattRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bond-cleaning-mount-gravatt",
  component: MountGravattPage,
});
const indooroopillyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bond-cleaning-indooroopilly",
  component: IndooroopillyPage,
});
const toowongRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bond-cleaning-toowong",
  component: ToowongPage,
});
const carindale = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bond-cleaning-carindale",
  component: CarindalePage,
});
const woolloongabbaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bond-cleaning-woolloongabba",
  component: WoolloongabbaPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  bondCleaningRoute,
  endOfLeaseRoute,
  carpetRoute,
  ovenRoute,
  windowRoute,
  contactRoute,
  paddingtonRoute,
  fortitudeValleyRoute,
  southBrisbaneRoute,
  newsteadRoute,
  chermside,
  mountGravattRoute,
  indooroopillyRoute,
  toowongRoute,
  carindale,
  woolloongabbaRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
