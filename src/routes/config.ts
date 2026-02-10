import type { unstable_RSCRouteConfig as RSCRouteConfig } from "react-router";

export function routes() {
  return [
    {
      id: "root",
      path: "",
      lazy: () => import("./root/route"),
      children: [
        {
          id: "home",
          index: true,
          lazy: () => import("./home/route"),
        },
        {
          id: "about",
          path: "about",
          lazy: () => import("./about/route"),
        },
        {
          id: "pokemon-detail",
          path: "pokemon/:id",
          lazy: () => import("./pokemon-detail/route"),
        },
        {
          id: "login",
          path: "login",
          lazy: () => import("./auth/login/route"),
        },
        {
          id: "sign-up",
          path: "sign-up",
          lazy: () => import("./auth/sign-up/route"),
        },
      ],
    },
  ] satisfies RSCRouteConfig;
}
