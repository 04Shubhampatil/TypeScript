import React from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setLoading, setUser } from "../Redux/authSlice";
import { useAppSelector } from "../hook/lod";

function LogIn() {
  const dispatch = useDispatch();
  const loading = useAppSelector((state) => state.auth.loading);
  const navigate = useNavigate();

  const [input, setInput] = React.useState({
    userName: "",
    password: "",
    role: "user",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(setLoading(true));

    try {
      const res = await axios.post(
        "http://localhost:5500/api/user/login",
        input,
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        },
      );

      if (res.data.success) {
        dispatch(setUser(res.data.user));
        toast.success(res.data.message);
        setTimeout(() => navigate("/"), 1000);
      } else {
        toast.error(res.data.message);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Something went wrong!");
      console.error(error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="w-full flex items-center justify-center">
      <form
        className="flex flex-col gap-3 my-4 py-8 px-10 border-2 border-black rounded-sm"
        onSubmit={handleSubmit}
      >
        <label>Username</label>
        <input
          className="py-2 px-4 border-2 border-black"
          type="text"
          name="userName"
          value={input.userName}
          onChange={handleChange}
        />

        <label>Password</label>
        <input
          className="py-2 px-4 border-2 border-black"
          type="password"
          name="password"
          value={input.password}
          onChange={handleChange}
        />

        <div className="mt-2">
          <label className="mr-2">User</label>
          <input
            type="radio"
            name="role"
            value="user"
            checked={input.role === "user"}
            onChange={handleChange}
          />
          <label className="ml-4 mr-2">Admin</label>
          <input
            type="radio"
            name="role"
            value="admin"
            checked={input.role === "admin"}
            onChange={handleChange}
          />
        </div>

        <button
          className="py-2 px-4 border-2 border-black mt-3 rounded-md bg-gray-400 font-semibold"
          type="submit"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Log In"}
        </button>

        <p>
          Don’t have an account?{" "}
          <span
            className="text-blue-500 cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </span>
        </p>
      </form>
      <Toaster position="top-right" />
    </div>
  );
}

export default LogIn;
