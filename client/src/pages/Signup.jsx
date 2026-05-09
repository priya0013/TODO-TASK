import { Link } from "react-router-dom";

function Signup() {

  return (

    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-900">

      <div className="w-[400px] bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-3xl shadow-2xl">

        <h1 className="text-4xl font-bold text-white text-center mb-2">
          Create Account
        </h1>

        <p className="text-gray-300 text-center mb-8">
          Signup to get started
        </p>

        <input
          type="text"
          placeholder="Enter Name"
          className="w-full p-3 mb-4 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none border border-white/20 focus:border-blue-400"
        />

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full p-3 mb-4 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none border border-white/20 focus:border-pink-400"
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full p-3 mb-6 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none border border-white/20 focus:border-purple-400"
        />

        <button
          className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 transition-all duration-300 p-3 rounded-xl text-white font-semibold shadow-lg"
        >
          Signup
        </button>

        <p className="text-gray-300 text-center mt-6">

          Already have an account?

          <Link
            to="/"
            className="text-blue-400 ml-2 hover:underline"
          >
            Login
          </Link>

        </p>

      </div>

    </div>

  );
}

export default Signup;