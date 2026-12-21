import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "@fontsource-variable/onest";
import "./index.css";
import App from "./App.tsx";
import { HomePage } from "./pages/HomePage";
import { ProjectPage } from "./pages/ProjectPage";

const router = createBrowserRouter([{
  path: "/",
  element: <App />,
  children: [
    { index: true, element: <HomePage /> },
    { path: "projects/:slug", element: <ProjectPage /> },
    { path: "*", element: <ProjectPage /> },
  ],
}]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
