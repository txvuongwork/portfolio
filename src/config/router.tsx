import { PATH } from "@/constants";
import { HomePage } from "@/pages";
import { createBrowserRouter } from "react-router";

export const routers = createBrowserRouter([
  {
    path: PATH.HOME,
    element: <HomePage />,
  },
]);
