import { createBrowserRouter } from "react-router";

import { adminRoutes, vendorRoutes } from "./routes";
import { publicRoutes } from "./routes/public-routes";

export function createAppRouter() {
  return createBrowserRouter([
    ...publicRoutes,
    ...adminRoutes,
    ...vendorRoutes,
  ]);
}

export const router = createAppRouter();
