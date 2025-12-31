import {
  createBrowserRouter,
} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/users/Users";
import Violations from "./pages/Violations";

const router = createBrowserRouter([
  {
    path: "/",
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "users",
        element: <Users />,
      },
      {
        path: "violations",
        element: <Violations />,
      },
    ]
  },
]);

export default router