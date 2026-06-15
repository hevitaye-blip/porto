import { createBrowserRouter, RouterProvider } from "react-router"

import RootLayout from "./layout/RootLayout"
import Home from "./page/Home"
import About from "./page/About"
import Contact from "./page/Contact"

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}