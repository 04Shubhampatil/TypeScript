import React from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {  useAppSelector } from "../hook/lod";
import { useAppDispatch } from "../hook/lod";
import { setLoading } from "../Redux/authSlice";

function SignUp() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const loading = useAppSelector((state) => state.auth.loading);

  type UserData = {
    userName: string;
    email: string;
    password: string;
    phone: string;
    role: string;
  };

  const [input, setInput] = React.useState<UserData>({
    userName: "",
    email: "",
    password: "",
    phone: "",
    role: "user",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(setLoading(true));

    try {
      const res = await axios.post("http://localhost:5500/api/user/register", input, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        setTimeout(() => navigate("/login"), 1000);
      } else {
        toast.error(res.data.message);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="w-full flex items-center justify-center">
      <form
        className="w-sm flex flex-col gap-3 my-4 py-8 px-10 border-2 border-black rounded-sm"
        onSubmit={handleSubmit}
      >
        <label>Username</label>
        <input
          required
          className="py-2 px-4 border-2 border-black"
          type="text"
          name="userName"
          value={input.userName}
          onChange={handleChange}
        />

        <label>Email</label>
        <input
          required
          className="py-2 px-4 border-2 border-black"
          type="email"
          name="email"
          value={input.email}
          onChange={handleChange}
        />

        <label>Phone</label>
        <input
          required
          className="py-2 px-4 border-2 border-black"
          type="tel"
          name="phone"
          value={input.phone}
          onChange={handleChange}
        />

        <label>Password</label>
        <input
          required
          className="py-2 px-4 border-2 border-black"
          type="password"
          name="password"
          value={input.password}
          onChange={handleChange}
        />

        <div className="mt-2">
          <label>User</label>
          <input
            type="radio"
            name="role"
            value="user"
            checked={input.role === "user"}
            onChange={handleChange}
          />
          <label className="ml-4">Admin</label>
          <input
            type="radio"
            name="role"
            value="admin"
            checked={input.role === "admin"}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="py-2 px-4 border-2 border-black mt-3 rounded-md bg-gray-400 font-semibold"
        >
          {loading ? "Signing up..." : "Sign Up"}
        </button>

        <p>
          Already have an account?{" "}
          <span className="text-blue-500 cursor-pointer" onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </form>
      <Toaster position="top-right" />
    </div>
  );
}

export default SignUp;
