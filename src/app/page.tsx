// src/app/page.tsx
export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center p-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        Welcome to ClickGoki
      </h1>
      <p className="text-lg text-gray-700 max-w-xl">
        ClickGoki is your simple and smart platform. Stay connected and explore amazing features.
      </p>
      <button className="mt-6 px-6 py-3 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600">
        Get Started
      </button>
    </main>
  );
}

