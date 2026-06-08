export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-900">404</h1>
        <p className="text-gray-500 mt-2">Store not found</p>

        <a
          href="http://localhost:3000"
          className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Go Home
        </a>
      </div>
    </div>
  );
}