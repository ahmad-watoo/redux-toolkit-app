// import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../slices/authSlice";
import { useState } from "react";
import toast from "react-hot-toast";
import { useAppSelector, useAppDispatch } from "../hooks";

function AuthApp() {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  const { user, isLoggedIn } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  const handleLogin = () => {
    if (username === "Ahmad") {
      dispatch(login({ name: username }));
      toast.success("Login Successful 🎉");
      setError("");
      setUsername("");
    } else {
      setError("Invalid username");
      toast.error("Invalid Username ❌");
    }
  };

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="mb-6 text-center text-3xl font-bold text-slate-800">
          Authentication
        </h1>

        {isLoggedIn ? (
          <div className="text-center">
            <h2 className="mb-4 text-2xl font-bold text-green-600">
              Welcome, {user?.name} 👋
            </h2>

            <button
              onClick={() => dispatch(logout())}
              className="w-full rounded-xl bg-red-500 py-3 font-semibold text-white hover:bg-red-600 cursor-pointer transition duration-300 ease-in-out"
            >
              Logout
            </button>
          </div>
        ) : (
          <div>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mb-3 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
            />

            {error && <p className="mb-3 text-sm text-red-500">{error}</p>}

            <button
              onClick={handleLogin}
              className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 cursor-pointer transition duration-300 ease-in-out"
            >
              Login
            </button>

            <p className="mt-3 text-center text-sm text-slate-500">
              Try username: <strong>Ahmad</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
export default AuthApp;
