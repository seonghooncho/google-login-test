// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./pages/App.jsx";
import Success from "./pages/Success.jsx";
import Member from "./pages/Member.jsx";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/oauth2/success", element: <Success /> },
  { path: "/member", element: <Member /> }, // ← GET /api/member 보기 페이지
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
