import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout";

import HomePage from "@/pages/HomePage";
import PersonalPage from "@/pages/PersonalPage";
import Lab1Page from "@/pages/Lab1Page";
import Lab2Page from "@/pages/Lab2Page";
import TodoPage from "@/features/todos/ui/TodoPage";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/personal", element: <PersonalPage /> },
      { path: "/lab1", element: <Lab1Page /> },
      { path: "/lab2", element: <Lab2Page /> },
      { path: "/todo-list", element: <TodoPage /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
