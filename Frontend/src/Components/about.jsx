import React from "react";

export default function AboutPage() {
  return (
    <section className="max-w-screen-xl mx-auto px-4 py-16 mt-20">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-pink-500 mb-4">
          About Blogify
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Where stories come alive and ideas find their audience.
        </p>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-pink-100/40 to-purple-100/40 dark:from-pink-500/20 dark:to-purple-500/20 rounded-2xl p-8 md:p-12 mb-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-6">
            A Place for Writers, Creators & Readers
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Blogify was founded to give everyone a voice. Whether you're a
            storyteller, a photographer, or just someone with an idea, our
            platform makes it easy to create, share, and connect.
          </p>
          <button className="bg-pink-500 hover:bg-pink-600 text-white font-medium px-8 py-3 rounded-lg transition-colors duration-300">
            Start Writing Today
          </button>
        </div>
      </div>

      {/* About Content */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Image Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=600&h=400&fit=crop"
            alt="Writing a blog"
            className="w-full h-64 object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              Share Your Voice
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Publish your stories, essays, and articles with a simple, elegant
              editor.
            </p>
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
              Who We Are
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Blogify is a community of passionate writers and readers. We
              believe that every voice deserves to be heard and every idea
              should have a place to grow.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              From short poems to long-form think pieces, we welcome creativity
              in all forms and styles.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
              Our Mission
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              To inspire, connect, and empower people through storytelling and
              the exchange of ideas.
            </p>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-8">
          Our Core Values
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Creativity",
              description: "We celebrate unique voices and fresh perspectives.",
              icon: "✍️",
            },
            {
              title: "Community",
              description: "A space for meaningful connections and conversations.",
              icon: "🤝",
            },
            {
              title: "Freedom",
              description: "Your ideas, your style, your way of telling them.",
              icon: "🌍",
            },
          ].map((value, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 text-center"
            >
              <div className="text-4xl mb-4">{value.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                {value.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { number: "10K+", label: "Active Writers" },
          { number: "200K+", label: "Published Posts" },
          { number: "500K+", label: "Monthly Readers" },
          { number: "100+", label: "Countries Connected" },
        ].map((stat, index) => (
          <div
            key={index}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 text-center"
          >
            <div className="text-3xl font-bold text-pink-500 mb-2">
              {stat.number}
            </div>
            <div className="text-gray-600 dark:text-gray-300">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Team Section */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-8">
          Meet Our Team
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Sophia Lee",
              role: "Founder & Chief Editor",
              image:
                "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150&h=150&fit=crop&crop=face",
              bio: "Passionate storyteller & community builder.",
            },
            {
              name: "David Kim",
              role: "Tech Lead",
              // ✅ UPDATED URL (replaced the non-working link)
              image:
                "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=faces",
              bio: "Developer focused on user-friendly design.",
            },
            {
              name: "Maria Gonzalez",
              role: "Content Strategist",
              image:
                "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face",
              bio: "Helping writers reach and engage their audience.",
            },
          ].map((member, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 text-center"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=150&h=150&fit=crop&crop=faces";
                }}
              />
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-1">
                {member.name}
              </h3>
              <p className="text-pink-500 font-medium mb-2">{member.role}</p>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl p-8 md:p-12 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Start Your Blogging Journey Today
        </h2>
        <p className="text-white/90 mb-6 max-w-2xl mx-auto">
          Join thousands of writers and readers on Blogify. Share your story
          with the world.
        </p>
        <button className="bg-white text-pink-500 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-300">
          Sign Up for Free
        </button>
      </div>
    </section>
  );
}
