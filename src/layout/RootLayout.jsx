import { Outlet } from "react-router"
import Navbar1 from "./Navbar1"

export default function RootLayout() {
  return (
    <div>
      <Navbar1 />
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  )
}