import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from "react-hook-form";
import toast, { Toaster } from 'react-hot-toast';

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const response = await fetch('http://localhost:4001/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });
      if (!response.ok) {
        const errorResult = await response.json();
        toast.error(errorResult.message || 'Login failed');
        return;
      }
    const result = await response.json();
    localStorage.setItem('token', result.token);
    toast.success(result.message || 'Login successful');
    window.dispatchEvent(new Event('login'));
    document.getElementById("my_modal_2").close();
    
    // Role-based redirection
    setTimeout(() => {
      if (result.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    }, 500);
    } catch (error) {
      toast.error('Network error: ' + error.message);
    }
  };

 const logout = () => {
  localStorage.removeItem('token');
  window.dispatchEvent(new Event('logout'));
  toast.success('Logout successful');
  setTimeout(() => {
    navigate('/');
  }, 100);
};


 return (
  <>
    <Toaster />
    <div>
      <dialog id="my_modal_2" className="modal">
        <div className="modal-box bg-white dark:bg-slate-900 rounded-xl shadow-lg p-8 relative max-w-md w-full">
          <form onSubmit={handleSubmit(onSubmit)} method="dialog">
            {/* Close button */}
            <Link
              to="/"
              className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3 text-gray-500 hover:text-red-500 transition-colors"
              onClick={() => document.getElementById("my_modal_2").close()}
            >
              ✕
            </Link>

            {/* Title */}
            <h3 className="text-3xl font-extrabold text-center text-[#00C2A8] mb-6">
              Login
              <div className="h-1 w-16 bg-[#00C2A8] mx-auto mt-2 rounded-full"></div>
            </h3>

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
                Login
              </button>
              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                Not Registered?{" "}
                <Link
                  to="/signup"
                  className="font-medium text-[#00C2A8] hover:underline"
                >
                  Signup
                </Link>
              </p>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  </>
);

}

export default Login;
