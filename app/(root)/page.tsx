export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Header */}
      <header className="p-6 shadow-md bg-gray-950">
        <h1 className="text-3xl font-extrabold tracking-wide text-center">
          Revolution Brothers
        </h1>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl md:text-3xl font-bold text-red-400">
            oops not yet, platform in use from 1/10/2025
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-gray-400 border-t border-gray-700">
        powered by <span className="font-semibold text-white">Revolution Dev</span>
      </footer>
    </div>
  );
}
