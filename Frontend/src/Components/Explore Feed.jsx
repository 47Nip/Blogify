// src/pages/Discover.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

export default function Discover() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentModal, setCommentModal] = useState({ open: false, postId: null });
  const [readMoreModal, setReadMoreModal] = useState({ open: false, post: null });
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  // Check authentication and fetch user data
  useEffect(() => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      navigate('/');
      toast.error('Please login first');
      return;
    }

    // Simple check - if token exists, user is logged in
    setCurrentUser(true);
    setUserData({ token });

    // Fetch all blogs from database
    const fetchBlogs = async () => {
      try {
        const response = await axios.get("http://localhost:4001/blogs", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        const blogsWithDetails = response.data.map(blog => ({
          ...blog,
          likesCount: blog.likes ? blog.likes.length : 0,
          commentsCount: blog.comments ? blog.comments.length : 0,
          isLiked: blog.likes ? blog.likes.includes('user-id') : false
        }));
        setPosts(blogsWithDetails);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching blogs:", error);
        toast.error("Failed to load blogs");
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [navigate]);

  const likePost = async (postId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Please login to like posts');
      return;
    }

    try {
      const response = await axios.post(
        `http://localhost:4001/blogs/${postId}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setPosts((list) =>
        list.map((p) =>
          p._id === postId
            ? {
                ...p,
                likesCount: response.data.likes,
                isLiked: response.data.isLiked
              }
            : p
        )
      );
    } catch (error) {
      console.error('Error liking post:', error);
      toast.error('Failed to like post');
    }
  };

  const openComments = async (postId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please login to view comments');
        return;
      }

      // Fetch fresh comments for this post
      const response = await axios.get(`http://localhost:4001/blogs/${postId}/comments`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      // Update the post with fresh comments
      setPosts(prevPosts => 
        prevPosts.map(post => 
          post._id === postId 
            ? { ...post, comments: response.data.comments || [] }
            : post
        )
      );

      setCommentModal({ open: true, postId });
    } catch (error) {
      console.error('Error fetching comments:', error);
      toast.error('Failed to load comments');
    }
  };

  const closeComments = () => setCommentModal({ open: false, postId: null });
  
  const openReadMore = (post) => setReadMoreModal({ open: true, post: post });
  const closeReadMore = () => setReadMoreModal({ open: false, post: null });

  const sharePost = async (post) => {
    const url = `${window.location.origin}/post/${post._id}`;
    const title = post.title;

    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // user canceled
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied to clipboard!");
      } catch {
        toast.error("Share not supported. Copy this link: " + url);
      }
    }
  };

  const handleCreateBlog = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Please login to create a blog post');
      return;
    }
    navigate('/blog');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return "Yesterday";
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 dark:from-slate-900 dark:to-slate-950 mt-10">
      {/* Toast Container */}
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            style: {
              background: '#22c55e',
            },
          },
          error: {
            duration: 4000,
            style: {
              background: '#ef4444',
            },
          },
        }}
      />

      {/* Page header */}
      <header className="max-w-6xl mx-auto px-4 pt-10 pb-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-pink-500">
              Discover
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              See what people are writing today. Like, comment, and share your favorites.
            </p>
          </div>
          <Link
            to="/"
            className="hidden md:inline-flex text-sm px-4 py-2 rounded-full border border-pink-300/60 text-pink-500 hover:bg-pink-50 dark:border-pink-500/40 dark:hover:bg-pink-500/10 transition"
          >
            Home
          </Link>
        </div>
      </header>

      {/* Feed */}
      <main className="max-w-6xl mx-auto px-4 pb-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg border border-gray-100 dark:border-slate-800 transition"
            >
              <Link to={`/post/${post._id}`} className="block overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                  src={post.image ? `http://localhost:4001/${post.image}` : "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1600&auto=format&fit=crop"}
                  alt={post.title}
                  className="h-48 w-full object-cover"
                />
              </Link>

              <div className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src="https://i.pravatar.cc/100?img=32"
                    alt={post.authorUsername || "Author"}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-sm font-semibold text-gray-800 dark:text-white">
                      {post.authorUsername || "Anonymous"}
                    </div>
                    <div className="text-xs text-gray-500">{formatDate(post.createdAt)}</div>
                  </div>
                </div>

                <Link to={`/post/${post._id}`}>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
                    {post.content.substring(0, 150)}...
                  </p>
                </Link>

                {/* Tags */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 rounded-full bg-pink-50 text-pink-600 dark:bg-pink-500/10 dark:text-pink-300"
                    >
                      #{t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => likePost(post._id)}
                      className={`inline-flex items-center gap-1 transition ${
                        post.isLiked
                          ? 'text-pink-500 hover:text-pink-600'
                          : 'text-gray-600 dark:text-gray-300 hover:text-pink-500'
                      }`}
                    >
                      <motion.svg
                        whileTap={{ scale: 0.85 }}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
                        fill={post.isLiked ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth={post.isLiked ? 0 : 2}
                      >
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 
                          3.5 4 5.5 4c1.54 0 3.04.99 3.57 2.36h.87C10.46 4.99 
                          11.96 4 13.5 4 15.5 4 17 6 17 8.5c0 3.78-3.4 6.86-8.55 
                          11.54L12 21.35z" />
                      </motion.svg>
                      <span className="text-sm">{post.likesCount || 0}</span>
                    </button>

                    <button
                      onClick={() => openComments(post._id)}
                      className="inline-flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-pink-500 transition"
                    >
                      <motion.svg
                        whileTap={{ scale: 0.9 }}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
                        fill="currentColor"
                      >
                        <path d="M20 2H4a2 2 0 00-2 2v18l4-4h14a2 2 0 002-2V4a2 2 0 00-2-2z" />
                      </motion.svg>
                      <span className="text-sm">{post.commentsCount || 0}</span>
                    </button>

                    <button
                      onClick={() => sharePost(post)}
                      className="inline-flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-pink-500 transition"
                    >
                      <motion.svg
                        whileTap={{ rotate: 20, scale: 0.95 }}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
                        fill="currentColor"
                      >
                        <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7a3.27 
                          3.27 0 000-1.39l7-4.11A2.99 2.99 0 0018 7.91c1.66 0 
                          3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .23.03.45.08.66l-7 
                          4.11a3.02 3.02 0 00-2.08-.83C3.34 8.85 2 10.19 2 
                          11.85s1.34 3 3 3c.79 0 1.5-.33 2-.86l7.05 4.13c-.05.2-.08.41-.08.63 
                          0 1.65 1.34 3 3 3s3-1.35 3-3-1.34-3-3-3z" />
                      </motion.svg>
                      <span className="text-sm">Share</span>
                    </button>
                  </div>

                  <button
                    onClick={() => openReadMore(post)}
                    className="text-sm font-medium text-pink-500 hover:underline cursor-pointer"
                  >
                    Read More
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </main>

      {/* Floating + button (bottom-right) */}
      <button
        onClick={handleCreateBlog}
        className="fixed bottom-6 right-6"
      >
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="relative inline-flex h-14 w-14 items-center justify-center rounded-full
                     bg-pink-500 text-white shadow-lg hover:bg-pink-600 transition"
        >
          <span className="text-3xl leading-none">+</span>
          {/* subtle pulse aura */}
          <span className="absolute inset-0 rounded-full animate-ping bg-pink-500/30"></span>
        </motion.button>
      </button>

      {/* Comments Modal */}
      <AnimatePresence>
        {commentModal.open && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeComments}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {commentModal.open && (
          <motion.div
            key="dialog"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="fixed z-50 inset-0 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 shadow-xl border border-gray-100 dark:border-slate-800 overflow-hidden">
              <div className="p-5 border-b border-gray-100 dark:border-slate-800">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                  Comments
                </h4>
              </div>
              <div className="p-5 space-y-4 max-h-[50vh] overflow-y-auto">
                {(() => {
                  const currentPost = posts.find(p => p._id === commentModal.postId);
                  return currentPost && currentPost.comments && currentPost.comments.length > 0 ? (
                    currentPost.comments.map((comment, idx) => (
                      <div key={comment._id || idx} className="flex gap-3">
                        <img
                          src="https://i.pravatar.cc/100?img=32"
                          alt={comment.username || "User"}
                          className="h-8 w-8 rounded-full object-cover"
                        />
                        <div>
                          <p className="text-sm font-semibold text-gray-800 dark:text-white">
                            {comment.username || "Anonymous"}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {comment.text}
                          </p>
                          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                            {formatDate(comment.createdAt)}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                      <p>No comments yet. Be the first to comment!</p>
                    </div>
                  );
                })()}
              </div>
              <div className="p-5 border-t border-gray-100 dark:border-slate-800">
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const formData = new FormData(e.target);
                    const commentText = formData.get('commentText');
                    const token = localStorage.getItem('token');
                    
                    if (!token) {
                      toast.error('Please login to comment');
                      return;
                    }

                    if (!commentText || commentText.trim() === '') {
                      toast.error('Please enter a comment');
                      return;
                    }

                    try {
                      const response = await axios.post(
                        `http://localhost:4001/blogs/${commentModal.postId}/comment`,
                        { text: commentText.trim() },
                        {
                          headers: {
                            Authorization: `Bearer ${token}`,
                            'Content-Type': 'application/json'
                          }
                        }
                      );

                      // Update the post with the new comment
                      setPosts(prevPosts => 
                        prevPosts.map(post => 
                          post._id === commentModal.postId 
                            ? { 
                                ...post, 
                                comments: [...(post.comments || []), response.data.comment],
                                commentsCount: (post.commentsCount || 0) + 1
                              }
                            : post
                        )
                      );

                      e.target.reset();
                      toast.success("Comment posted successfully!");
                    } catch (error) {
                      console.error('Error posting comment:', error);
                      if (error.response) {
                        toast.error(error.response.data.message || 'Failed to post comment');
                      } else {
                        toast.error('Network error. Please try again.');
                      }
                    }
                  }}
                  className="flex items-center gap-3"
                >
                  <input
                    type="text"
                    name="commentText"
                    placeholder="Write a comment..."
                    className="flex-1 rounded-lg border border-gray-300 dark:border-slate-700 px-3 py-2 text-sm
                               focus:outline-none focus:ring-2 focus:ring-pink-400 dark:bg-slate-800 dark:text-white"
                    required
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-pink-500 text-white hover:bg-pink-600 transition"
                  >
                    Post
                  </button>
                  <button
                    type="button"
                    onClick={closeComments}
                    className="px-3 py-2 rounded-lg border text-sm border-gray-300 dark:border-slate-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-slate-800 transition"
                  >
                    Close
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Read More Modal Backdrop */}
      <AnimatePresence>
        {readMoreModal.open && (
          <motion.div
            key="readmore-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeReadMore}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 mb-10"
          />
        )}
      </AnimatePresence>

      {/* Read More Modal Dialog */}
      <AnimatePresence>
        {readMoreModal.open && readMoreModal.post && (
          <motion.div
            key="readmore-dialog"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="fixed z-50 inset-0 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-2xl max-h-[90vh] rounded-2xl bg-white dark:bg-slate-900 shadow-xl border border-gray-100 dark:border-slate-800 overflow-hidden mb-10">
              <div className="p-6 border-b border-gray-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {readMoreModal.post.title}
                  </h2>
                  <button
                    onClick={closeReadMore}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition mb-10"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <img
                    src="https://i.pravatar.cc/100?img=32"
                    alt={readMoreModal.post.authorUsername || "Author"}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-sm font-semibold text-gray-800 dark:text-white">
                      {readMoreModal.post.authorUsername || "Anonymous"}
                    </div>
                    <div className="text-xs text-gray-500">{formatDate(readMoreModal.post.createdAt)}</div>
                  </div>
                </div>
              </div>
              
              <div className="p-6 overflow-y-auto max-h-[60vh]">
                {readMoreModal.post.image && (
                  <img
                    src={`http://localhost:4001/${readMoreModal.post.image}`}
                    alt={readMoreModal.post.title}
                    className="w-full h-64 object-cover rounded-lg mb-4"
                  />
                )}
                
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                    {readMoreModal.post.content}
                  </p>
                </div>
                
                {readMoreModal.post.tags && readMoreModal.post.tags.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {readMoreModal.post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-sm px-3 py-1 rounded-full bg-pink-50 text-pink-600 dark:bg-pink-500/10 dark:text-pink-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="p-4 border-t border-gray-100 dark:border-slate-800 mb-10">
                <button
                  onClick={closeReadMore}
                  className="w-full py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition mb-10"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
