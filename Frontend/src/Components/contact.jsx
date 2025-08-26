import React, { useState } from "react";
import { useForm } from "react-hook-form";
import ContactImg from "../../public/contact.jpg";

function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const onSubmit = async (data) => {
    setLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const response = await fetch("http://localhost:4001/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.Name,
          email: data.Email,
          message: data.message,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setSuccessMessage(
          "Thank you! Your message has been sent successfully."
        );
        reset();
      } else {
        setErrorMessage(
          result.error || "Failed to send message. Please try again."
        );
      }
    } catch {
      setErrorMessage(
        "Network error. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-teal-50 to-white dark:from-slate-900 dark:to-slate-800 py-16 mt-20">
      {/* Header */}
      <div className="text-center mb-12 px-4">
        <h1 className="text-4xl font-bold text-teal-600 dark:text-teal-400 mb-4">
          Get in Touch
        </h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
          Have questions, feedback, or just want to say hello? Fill out the form
          and we'll get back to you as soon as possible.
        </p>
      </div>

      {/* Alerts */}
      <div className="max-w-4xl mx-auto px-4">
        {successMessage && (
          <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-lg shadow-sm">
            {successMessage}
          </div>
        )}
        {errorMessage && (
          <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg shadow-sm">
            {errorMessage}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row bg-white dark:bg-slate-900 rounded-2xl shadow-lg overflow-hidden">
        {/* Left Image */}
        <div className="w-full md:w-1/2">
          <img
            src={ContactImg}
            alt="Contact Us"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name */}
            <div className="relative">
              <input
                type="text"
                id="Name"
                placeholder=" "
                className="peer w-full border rounded-lg p-3 dark:bg-slate-900 dark:text-white dark:border-gray-600 focus:border-teal-500 outline-none transition"
                {...register("Name", { required: true })}
              />
              <label
                htmlFor="Name"
                className="absolute left-3 top-3 text-gray-500 peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-focus:top-[-10px] peer-focus:text-sm peer-focus:text-teal-500 transition-all bg-white dark:bg-slate-900 px-1"
              >
                Your Name
              </label>
              {errors.Name && (
                <p className="text-sm text-red-500 mt-1">
                  Please enter your name
                </p>
              )}
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                id="Email"
                placeholder=" "
                className="peer w-full border rounded-lg p-3 dark:bg-slate-900 dark:text-white dark:border-gray-600 focus:border-teal-500 outline-none transition"
                {...register("Email", { required: true })}
              />
              <label
                htmlFor="Email"
                className="absolute left-3 top-3 text-gray-500 peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-focus:top-[-10px] peer-focus:text-sm peer-focus:text-teal-500 transition-all bg-white dark:bg-slate-900 px-1"
              >
                Your Email
              </label>
              {errors.Email && (
                <p className="text-sm text-red-500 mt-1">
                  Please enter your email
                </p>
              )}
            </div>

            {/* Message */}
            <div className="relative">
              <textarea
                id="message"
                placeholder=" "
                className="peer w-full border rounded-lg p-3 h-32 resize-none dark:bg-slate-900 dark:text-white dark:border-gray-600 focus:border-teal-500 outline-none transition"
                {...register("message", { required: true })}
              ></textarea>
              <label
                htmlFor="message"
                className="absolute left-3 top-3 text-gray-500 peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-focus:top-[-10px] peer-focus:text-sm peer-focus:text-teal-500 transition-all bg-white dark:bg-slate-900 px-1"
              >
                Your Message
              </label>
              {errors.message && (
                <p className="text-sm text-red-500 mt-1">
                  Please enter your message
                </p>
              )}
            </div>

            {/* Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={loading}
                className={`px-8 py-3 rounded-lg text-white bg-teal-500 hover:bg-teal-600 transition transform hover:scale-105 ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
