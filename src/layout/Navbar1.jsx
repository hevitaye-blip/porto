import { Link } from "react-router"

export default function Navbar1() {
  return (
    <nav className="bg-red-600 text-white p-4 flex flex-col md:flex-row justify-between items-center">

      <h1 className="font-bold text-xl">My Website</h1>

      <div className="flex gap-4 mt-2 md:mt-0">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/about" className="hover:underline">About</Link>
        <Link to="/contact" className="hover:underline">Contact</Link>
      </div>

    </nav>
  )
}