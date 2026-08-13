import { createBrowserRouter } from "react-router";

import AppLayout from "../components/layout/AppLayout";
import Dashboard from "../pages/dashboard/Dashboard";
import TaskDetails from "../pages/task_details/TaskDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "tasks/:id",
        element: <TaskDetails />,
      },
    ],
  },
]);

export default router;