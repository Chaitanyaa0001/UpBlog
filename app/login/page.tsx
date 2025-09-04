export default function LoginPage() {
  return (
    <main className="flex items-center justify-center min-h-[100vh] bg-gray-900 px-4">
      <div className="bg-gray-800 text-white w-full max-w-md p-8 rounded-xl shadow-lg">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-6">
          Welcome Back to{" "}
          <span className="text-blue-500">UpBlog 🚀</span>
        </h1>
        <p className="text-gray-400 text-center mb-8">
          Log in to continue sharing your stories.
        </p>

        {/* Form */}
        <form className="space-y-5">
          <div>
            <label className="block text-sm mb-2 text-gray-300">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-300">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition duration-200 font-medium"
          >
            Log In
          </button>
        </form>

        
      </div>
    </main>
  );
}
