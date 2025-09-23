import { Link } from "react-router-dom"

export const ErrorPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-white px-4">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Page not found</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6 text-center max-w-md">
        Oops! The page you are looking for doesn’t exist.  
        Maybe it was moved, or you mistyped the link.  
        Let’s get you back on track.
      </p>

      <Link
        to="/"
        className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg shadow-md transition"
      >
        Back to Home
      </Link>
    </div>
  );
}