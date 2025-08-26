import React, { useState, useEffect } from "react";
import blogimage from "../../public/blog.jpg";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

export default function CreateBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check authentication status on component mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please login to create a blog post");
        setLoading(false);
        return;
      }

      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      formData.append("tags", tags);
      if (image) {
        formData.append("image", image);
      }

      const response = await axios.post(
        "http://localhost:4001/create-blog",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Blog published successfully!");

      // Reset form
      setTitle("");
      setContent("");
      setTags("");
      setImage(null);

      // Redirect to explore feed
      setTimeout(() => {
        window.location.href = "/feed";
      }, 2000);
    } catch (error) {
      console.error("Error creating blog:", error);

      // More specific error handling
      if (error.response?.status === 401) {
        // Check if it's specifically a token expiration issue
        const errorMessage = error.response?.data?.message?.toLowerCase() || "";
        if (errorMessage.includes("token") || 
            errorMessage.includes("expired") || 
            errorMessage.includes("invalid") ||
            errorMessage.includes("unauthorized")) {
          toast.error("Session expired. Please login again.");
          localStorage.removeItem("token");
          setTimeout(() => {
            window.location.href = "/login";
          }, 1500);
        } else {
          // Other 401 errors (not necessarily token-related)
          toast.error("Authentication required. Please login.");
        }
      } else if (error.response?.status === 403) {
        toast.error("Access forbidden. Please login again.");
        localStorage.removeItem("token");
        setTimeout(() => {
          window.location.href = "/login";
        }, 1500);
      } else {
        toast.error(
          error.response?.data?.message || "Failed to publish blog"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f9fafb] via-[#ecfdf5] to-[#d1fae5] p-6 mt-20">
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#363636",
            color: "#fff",
          },
          success: {
            duration: 3000,
            style: {
              background: "#22c55e",
            },
          },
          error: {
            duration: 4000,
            style: {
              background: "#ef4444",
            },
          },
        }}
      />

      <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden w-full max-w-5xl flex flex-col md:flex-row border border-[#e0f2f1]">
        {/* Illustration Section */}
        <div className="md:w-1/2 bg-gradient-to-br from-[#00C2A8]/20 to-[#00C2A8]/5 flex items-center justify-center p-8">
          <img
            src={blogimage}
            alt="Writing illustration"
            className="max-w-xs md:max-w-sm drop-shadow-lg animate-fade-in rounded-lg"
          />
        </div>

        {/* Form Section */}
        <div className="md:w-1/2 p-8 space-y-6 mt-5">
          <h1 className="text-3xl font-bold text-[#173632] mb-2">
            ✏️ Share Your Story
          </h1>
          <p className="text-gray-600 text-sm mb-6">
            Write something inspiring. Your post will appear in the Feed for
            others to read, like, and share.
          </p>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Title */}
            <div>
              <label className="text-gray-700 text-sm">Blog Title</label>
              <input
                type="text"
                placeholder="Amazing Blog Title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full mt-1 p-3 rounded-lg border border-gray-200 focus:border-[#00C2A8] focus:ring-2 focus:ring-[#00C2A8]/40 shadow-sm outline-none transition-all"
                required
              />
            </div>

            {/* Content */}
            <div>
              <label className="text-gray-700 text-sm">Content</label>
              <textarea
                placeholder="Write something amazing..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full mt-1 p-3 rounded-lg border border-gray-200 focus:border-[#00C2A8] focus:ring-2 focus:ring-[#00C2A8]/40 shadow-sm outline-none min-h-[150px] transition-all"
                required
              />
            </div>

            {/* Tags */}
            <div>
              <label className="text-gray-700 text-sm">Tags</label>
              <input
                type="text"
                placeholder="e.g. travel, coding, lifestyle"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full mt-1 p-3 rounded-lg border border-gray-200 focus:border-[#00C2A8] focus:ring-2 focus:ring-[#00C2A8]/40 shadow-sm outline-none transition-all"
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="text-gray-700 text-sm">Cover Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="w-full mt-1 p-2 border border-gray-200 rounded-lg bg-white shadow-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:bg-[#00C2A8]/10 file:text-[#00C2A8] hover:file:bg-[#00C2A8]/20 transition-all"
              />
            </div>

            {/* Publish Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 bg-[#00C2A8] hover:bg-[#009B85] text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 relative overflow-hidden ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <span className="relative z-10">
                {loading ? "Publishing..." : "🚀 Publish Blog"}
              </span>
              <span className="absolute inset-0 bg-white/20 scale-0 hover:scale-150 transition-transform rounded-full"></span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
