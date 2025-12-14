export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">Welcome to BLACKFRAME</h1>
        <p className="text-xl text-gray-400 mb-8">
          A Next.js 14 App Router project with TypeScript and Tailwind CSS
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="https://nextjs.org/docs"
            className="px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Documentation
          </a>
          <a
            href="https://tailwindcss.com"
            className="px-6 py-3 border border-white text-white rounded-lg font-semibold hover:bg-white hover:text-black transition"
          >
            Tailwind CSS
          </a>
        </div>
      </div>
    </main>
  );
}
