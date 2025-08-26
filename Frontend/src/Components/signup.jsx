import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Login from "./login";
import { useForm } from "react-hook-form";
import toast, { Toaster } from 'react-hot-toast';

function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const response = await fetch('http://localhost:4001/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: data.username,
          email: data.email,
          password: data.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || 'Registration failed');
        return;
      }
      
      toast.success(result.message || 'User is created successfully!');
      navigate('/');

    } catch (error) {
      toast.error('Network error: ' + error.message);
    }
  };

return (
  <>
    <Toaster />
    <div className="flex h-screen items-center justify-center bg-transparent">
      <dialog
        id="my_modal_3"
        className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-8 relative max-w-md w-full"
        open
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Close button */}
          <Link
            to="/"
            className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3 text-gray-500 hover:text-red-500 transition-colors"
          >
            ✕
          </Link>

          {/* Title */}
          <h3 className="text-3xl font-extrabold text-center text-[#00C2A8] mb-6">
            Sign Up
            <div className="h-1 w-16 bg-[#00C2A8] mx-auto mt-2 rounded-full"></div>
          </h3>

          {/* Name */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter Your Full Name"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#00C2A8] focus:outline-none dark:bg-slate-800 dark:text-white"
              {...register("username", { required: true })}
            />
            {errors.username && (
              <p className="text-sm text-red-500 mt-1">
                This field is required
              </p>
            )}
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter Your Email"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#00C2A8] focus:outline-none dark:bg-slate-800 dark:text-white"
              {...register("email", { required: true })}
            />
            {errors.email && (
              <p className="text-sm text-red-500 mt-1">
                This field is required
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter Your Password"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#00C2A8] focus:outline-none dark:bg-slate-800 dark:text-white"
              {...register("password", { required: true })}
            />
            {errors.password && (
              <p className="text-sm text-red-500 mt-1">
                This field is required
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-4">
            <button
              type="submit"
              className="bg-[#FB7185] hover:bg-[#F43F5E] text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Sign Up
            </button>
            <p className="text-center text-sm text-gray-600 dark:text-gray-400">
              Have an account?{" "}
              <button
                type="button"
                className="font-medium text-[#00C2A8] hover:underline"
                onClick={() =>
                  document.getElementById("my_modal_2").showModal()
                }
              >
                Login
              </button>
              <Login />
            </p>
          </div>
        </form>
      </dialog>
    </div>
  </>
);

}

export default Signup;
