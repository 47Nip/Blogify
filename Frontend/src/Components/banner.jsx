import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CountUp from "react-countup";
import toast from "react-hot-toast";

// Unsplash free images for blogging
const HeroBG = "https://images.unsplash.com/photo-1504711434969-e33886168f5c";
const Cat1 = "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d";
const Cat2 = "https://images.unsplash.com/photo-1492724441997-5dc865305da7";
const Cat3 = "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d";

const posts = [
  { 
    img: "https://images.unsplash.com/photo-1522205408450-add114ad53fe",
    title: "The Future of Remote Work",
    author: "Sarah Lee",
    excerpt: "Remote work is changing the way we live and collaborate. Here's a look into trends shaping the future."
  },
  { 
    img: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d",
    title: "10 Tips for Minimalist Living",
    author: "James Carter",
    excerpt: "Minimalism isn't just about decluttering — it's a lifestyle choice that brings clarity and purpose."
  },
  { 
    img: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe",
    title: "Why Creativity Matters",
    author: "Anna Kim",
    excerpt: "Creativity fuels innovation, problem-solving, and emotional expression. Let's explore why it matters."
  }
];

function Banner() {
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    const message = localStorage.getItem("logoutMessage");
    if (message) {
      toast.success(message);
      localStorage.removeItem("logoutMessage");
    }
  }, []);

  return (
    <>
      {/* HERO */}
      <section
        className="relative h-[80vh] flex items-center justify-center text-center text-white"
        style={{
          backgroundImage: `url(${HeroBG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 max-w-2xl px-4">
          <h1 className="text-5xl font-extrabold leading-tight">
            Your Voice, Your Story, <span className="text-pink-400">Your Blog</span>
          </h1>
          <p className="mt-4 text-lg text-gray-200">
            Share your experiences, explore new perspectives, and connect with readers across the world.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <button className="px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white font-medium rounded-lg shadow-md transition">
              Start Writing
            </button>
            <button className="px-6 py-3 bg-white text-pink-500 font-medium rounded-lg shadow-md hover:bg-gray-100 transition">
              Read Blogs
            </button>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-screen-xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10 text-pink-500">Explore Topics</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[{ img: Cat1, title: "Lifestyle" }, { img: Cat2, title: "Technology" }, { img: Cat3, title: "Travel" }].map((cat, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-lg shadow-lg group cursor-pointer"
              >
                <img src={cat.img} alt={cat.title} className="h-60 w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                  <h3 className="text-2xl font-bold text-white">{cat.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED POSTS */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-screen-xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-pink-500 mb-10">Featured Blogs</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {posts.map((post, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-900 rounded-lg shadow hover:shadow-lg transition overflow-hidden">
                <img src={post.img} alt={post.title} className="h-48 w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">{post.title}</h3>
                  <p className="text-sm text-gray-500">by {post.author}</p>
                  <button 
                    className="mt-4 text-pink-500 font-medium hover:underline"
                    onClick={() => setSelectedPost(post)}
                  >
                    Read More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL */}
      <AnimatePresence>
        {selectedPost && (
          <>
            <motion.div 
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
            ></motion.div>

            <motion.div 
              className="fixed top-1/2 left-1/2 w-[90%] max-w-lg bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 z-50"
              initial={{ opacity: 0, scale: 0.8, y: "-50%", x: "-50%" }}
              animate={{ opacity: 1, scale: 1, y: "-50%", x: "-50%" }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <img src={selectedPost.img} alt={selectedPost.title} className="rounded-lg mb-4" />
              <h3 className="text-2xl font-bold mb-2 text-pink-500">{selectedPost.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{selectedPost.excerpt}</p>
              <button 
                onClick={() => setSelectedPost(null)}
                className="px-5 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition"
              >
                Close
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* STATS */}
      <section className="py-16 bg-gradient-to-r from-pink-500 to-orange-400 text-white">
        <div className="max-w-screen-xl mx-auto px-4 grid gap-8 md:grid-cols-3 text-center">
          {[
            { number: 2500, label: "Active Writers" },
            { number: 8000, label: "Blogs Published" },
            { number: 150, label: "Communities" }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <h3 className="text-5xl font-bold">
                <CountUp end={stat.number} duration={2} />+
              </h3>
              <p className="mt-2 text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA JOIN */}
      <section className="py-20 bg-white dark:bg-gray-900 text-center">
        <h2 className="text-4xl font-bold text-pink-500 mb-6">Join the Blogify Community</h2>
        <p className="max-w-xl mx-auto text-gray-600 dark:text-gray-300 mb-8">
          Whether you want to share your knowledge, tell your story, or explore ideas, Blogify is your space.
        </p>
        <button className="px-8 py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-lg shadow-lg font-medium transition">
          Get Started Today
        </button>
      </section>
    </>
  );
}

export default Banner;
