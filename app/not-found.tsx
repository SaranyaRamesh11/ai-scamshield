import Link from "next/link";

export default function NotFound() {

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 text-center">

      <h1 className="text-8xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
        404
      </h1>

      <p className="mt-6 text-3xl text-gray-400">
        Threat page not found.
      </p>

      <p className="mt-4 text-gray-500 max-w-xl leading-8">
        The page you are looking for may have been removed,
        renamed, or is temporarily unavailable.
      </p>

      <Link
        href="/"
        className="mt-10 px-10 py-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 font-bold text-xl hover:scale-105 transition duration-300"
      >
        Back Home
      </Link>

    </main>
  );
}