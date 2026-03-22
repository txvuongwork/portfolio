import { routers } from "@/config";
import type { FunctionComponent } from "react";
import { RouterProvider } from "react-router";

export const App: FunctionComponent = () => {
  return <RouterProvider router={routers} />;
};
