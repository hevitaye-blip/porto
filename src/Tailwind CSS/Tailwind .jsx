export default function Tailwind() {
  return (
    <div className="bg-blue-500 text-white p-6 rounded-lg text-center">
      <h1 className="text-2xl font-bold">
        My First Tailwind Component
      </h1>
      <p className="mt-2">
        This is a reusable component using Tailwind CSS
      </p>
      <button className="mt-4 bg-white text-blue-500 px-4 py-2 rounded">
        Click Me
      </button>
    </div>
  )
}