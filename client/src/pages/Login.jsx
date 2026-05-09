import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const num1 = 99;
  const num2 = 99;

  const [captcha, setCaptcha] = useState("");

  const handleLogin = () => {

    if(Number(captcha) !== num1 + num2){
      alert("Captcha incorrect");
      return;
    }

    navigate("/dashboard");
  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-purple-900 via-slate-900 to-pink-900">

      <div className="w-[400px] bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-3xl shadow-2xl">

        <h1 className="text-4xl font-bold text-white text-center mb-2">
          Welcome Back
        </h1>

        <p className="text-gray-300 text-center mb-8">
          Login to continue
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full p-3 mb-4 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none border border-white/20 focus:border-pink-400"
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full p-3 mb-4 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none border border-white/20 focus:border-purple-400"
        />

        <div className="bg-white/10 p-3 rounded-xl mb-4">

          <p className="text-white mb-2">
            What is {num1} + {num2} ?
          </p>

          <input
            type="text"
            placeholder="Enter Answer"
            value={captcha}
            onChange={(e) => setCaptcha(e.target.value)}
            className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none"
          />

        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:scale-105 transition-all duration-300 p-3 rounded-xl text-white font-semibold shadow-lg"
        >
          Login
        </button>

        <p className="text-gray-300 text-center mt-6">

          Don't have an account?

          <Link
            to="/signup"
            className="text-pink-400 ml-2 hover:underline"
          >
            Signup
          </Link>

        </p>

      </div>

    </div>

  );
}

export default Login;