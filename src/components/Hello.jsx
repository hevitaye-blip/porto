export default function Hello() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-500 text-white p-4 flex justify-between">
        <h1 className="font-bold text-xl">My Website</h1>

        <div className="flex gap-4">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">About</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>
      </nav>
      <div className="flex flex-col items-center justify-center text-center mt-20">

        <h1 className="text-5xl font-bold text-blue-600">
          Hello World 
        </h1>

        <p className="text-gray-600 mt-4 text 2xl">
          Welcome to my Tailwind CSS website
        </p>

        <div className="mt-6 flex gap-4">

          <button className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">
            Home
          </button>

          <button className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600">
            About
          </button>

          <button className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600">
            Contact
          </button>

        </div>

      </div>
    </div>
  )
}