import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center px-4">
      <div className="text-center text-white">
        <h1 className="text-5xl font-bold mb-4">Auth System</h1>
        <p className="text-xl mb-8">
          Secure authentication with role-based access control
        </p>

        <div className="flex gap-4 justify-center">
          <Link
            href="/signup"
            className="bg-white text-blue-500 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition duration-200"
          >
            Sign Up
          </Link>
          <Link
            href="/login"
            className="bg-transparent border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-blue-500 transition duration-200"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
