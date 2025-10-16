import { createBrowserRouter } from "react-router-dom";
import App from "./routes/App";

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <div>Oops! There's nothing here.</div>,
    Component: App,
    // children: [
    //   { index: true, Component: Home },
    //   {
    //     path: "auth",
    //     Component: AuthLayout,
    //     children: [
    //       { path: "login", Component: Login },
    //       { path: "register", Component: Register },
    //     ],
    //   },
    // ],
  },
]);

export default router;