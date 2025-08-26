import React, { useState, useEffect } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [activeTab, setActiveTab] = useState("users");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isEditDialogOpen, setEditDialogOpen] = useState(false);
  const [isEditBlogDialogOpen, setEditBlogDialogOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState({});
  const [currentBlog, setCurrentBlog] = useState({});
  
  // Pagination states
  const [pagination, setPagination] = useState({
    users: { page: 1, limit: 10, total: 0, search: "" },
    contacts: { page: 1, limit: 10, total: 0, search: "" },
    blogs: { page: 1, limit: 10, total: 0, search: "" }
  });

  const getToken = () => localStorage.getItem("token");

  // Generic fetch function with pagination
  const fetchData = async (endpoint, dataKey, tab) => {
    try {
      setLoading(true);
      setError(null);
      
      const { page, limit, search } = pagination[tab];
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...(search && { search })
      });

      const response = await axios.get(
        `http://localhost:4001${endpoint}?${params}`,
        {
          headers: { Authorization: `Bearer ${getToken()}` },
        }
      );
      
      // Handle both direct array responses and paginated responses
      let data, total;
      if (Array.isArray(response.data)) {
        data = response.data;
        total = response.data.length;
      } else {
        data = response.data.data || response.data;
        total = response.data.total || response.data.length;
      }
      
      if (tab === "users") setUsers(data);
      else if (tab === "contacts") setContacts(data);
      else if (tab === "blogs") setBlogs(data);
      
      setPagination(prev => ({
        ...prev,
        [tab]: { ...prev[tab], total }
      }));
      
    } catch (err) {
      setError(`Failed to fetch ${tab}`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch functions for each tab - using correct endpoints
  const fetchUsers = () => fetchData("/admin/users", "users", "users");
  const fetchContacts = () => fetchData("/contact", "contacts", "contacts");
  const fetchBlogs = () => fetchData("/blogs", "blogs", "blogs");

  // Handle tab change
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setError(null);
  };

  // Load data when tab changes
  useEffect(() => {
    if (activeTab === "users") {
      fetchUsers();
    } else if (activeTab === "contacts") {
      fetchContacts();
    } else if (activeTab === "blogs") {
      fetchBlogs();
    }
  }, [activeTab, pagination[activeTab].page, pagination[activeTab].search]);

  // Handle pagination
  const handlePageChange = (newPage) => {
    setPagination(prev => ({
      ...prev,
      [activeTab]: { ...prev[activeTab], page: newPage }
    }));
  };

  // Handle search
  const handleSearch = (searchTerm) => {
    setPagination(prev => ({
      ...prev,
      [activeTab]: { ...prev[activeTab], search: searchTerm, page: 1 }
    }));
  };

  // Delete user
  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`http://localhost:4001/admin/users/${userId}`, {
          headers: { Authorization: `Bearer ${getToken()}` },
        });
        setUsers(users.filter((user) => user._id !== userId));
        toast.success("User deleted successfully");
      } catch (err) {
        toast.error("Failed to delete user");
        console.error(err);
      }
    }
  };

  // Delete blog
  const handleDeleteBlog = async (blogId) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      try {
        await axios.delete(`http://localhost:4001/blogs/${blogId}`, {
          headers: { Authorization: `Bearer ${getToken()}` },
        });
        setBlogs(blogs.filter((blog) => blog._id !== blogId));
        toast.success("Blog deleted successfully");
      } catch (err) {
        toast.error("Failed to delete blog");
        console.error(err);
      }
    }
  };

  // Edit user
  const handleEditUser = (user) => {
    setCurrentUser(user);
    setEditDialogOpen(true);
  };

  // Edit blog
  const handleEditBlog = (blog) => {
    setCurrentBlog(blog);
    setEditBlogDialogOpen(true);
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `http://localhost:4001/admin/users/${currentUser._id}`,
        currentUser,
        { headers: { Authorization: `Bearer ${getToken()}` } }
      );
      setUsers(
        users.map((u) => (u._id === response.data._id ? response.data : u))
      );
      setEditDialogOpen(false);
      toast.success("User updated successfully");
    } catch (err) {
      toast.error("Failed to update user");
      console.error(err);
    }
  };

  const handleUpdateBlog = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `http://localhost:4001/blogs/${currentBlog._id}`,
        currentBlog,
        { headers: { Authorization: `Bearer ${getToken()}` } }
      );
      setBlogs(
        blogs.map((b) => (b._id === response.data._id ? response.data : b))
      );
      setEditBlogDialogOpen(false);
      toast.success("Blog updated successfully");
    } catch (err) {
      toast.error("Failed to update blog");
      console.error(err);
    }
  };

  // Input change handlers
  const handleUserInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentUser({ ...currentUser, [name]: value });
  };

  const handleBlogInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentBlog({ ...currentBlog, [name]: value });
  };

  // Pagination component
  const Pagination = ({ total, page, limit }) => {
    const totalPages = Math.ceil(total / limit);
    
    if (totalPages <= 1) return null;

    return (
      <div className="flex justify-center items-center gap-2 mt-4">
        <button
          onClick={() => handlePageChange(Math.max(1, page - 1))}
          disabled={page === 1}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="px-3 py-1">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => handlePageChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    );
  };

  // Search component
  const SearchBar = () => (
    <div className="mb-4">
      <input
        type="text"
        placeholder={`Search ${activeTab}...`}
        value={pagination[activeTab].search}
        onChange={(e) => handleSearch(e.target.value)}
        className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
      />
    </div>
  );

  if (loading && users.length === 0 && contacts.length === 0 && blogs.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
        <div className="text-red-500 text-xl">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex">
      <Toaster position="top-center" />
      {/* Sidebar */}
      <aside className="w-64 bg-white/80 backdrop-blur-md border-r border-gray-200 shadow-lg">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-indigo-600">Blogify Admin</h1>
        </div>
        <nav className="mt-8">
          <div className="px-6 space-y-2">
            <button
              onClick={() => handleTabChange("users")}
              className={`w-full text-left px-4 py-2 rounded-xl transition-all ${
                activeTab === "users"
                  ? "bg-indigo-100 text-indigo-700 font-semibold shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              👤 Manage Users
            </button>

            <button
              onClick={() => handleTabChange("contacts")}
              className={`w-full text-left px-4 py-2 rounded-xl transition-all ${
                activeTab === "contacts"
                  ? "bg-indigo-100 text-indigo-700 font-semibold shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              📩 Contact Messages
            </button>

            <button
              onClick={() => handleTabChange("blogs")}
              className={`w-full text-left px-4 py-2 rounded-xl transition-all ${
                activeTab === "blogs"
                  ? "bg-indigo-100 text-indigo-700 font-semibold shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              📝 Published Blogs
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        {activeTab === "users" && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Active Users
            </h2>
            <SearchBar />
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Role
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {(!users || users.length === 0) ? (
                    <tr>
                      <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                        No users found
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => (
                      <tr key={user._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">{user.username}</td>
                        <td className="px-6 py-4">{user.email}</td>
                        <td className="px-6 py-4">{user.role || "User"}</td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleEditUser(user)}
                            className="text-indigo-600 hover:text-indigo-900 mr-4"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user._id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              <Pagination 
                total={pagination.users.total} 
                page={pagination.users.page} 
                limit={pagination.users.limit} 
              />
            </div>
          </section>
        )}

        {activeTab === "contacts" && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Contact Messages
            </h2>
            <SearchBar />
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Email</th>
                    <th className="px-6 py-3">Subject</th>
                    <th className="px-6 py-3">Message</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {(!contacts || contacts.length === 0) ? (
                    <tr>
                      <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                        No contact messages found
                      </td>
                    </tr>
                  ) : (
                    contacts.map((c) => (
                      <tr key={c._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">{c.name}</td>
                        <td className="px-6 py-4">{c.email}</td>
                        <td className="px-6 py-4">{c.subject}</td>
                        <td className="px-6 py-4 truncate max-w-xs">
                          {c.message}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              <Pagination 
                total={pagination.contacts.total} 
                page={pagination.contacts.page} 
                limit={pagination.contacts.limit} 
              />
            </div>
          </section>
        )}

        {activeTab === "blogs" && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Published Blogs
            </h2>
            <SearchBar />
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3">Title</th>
                    <th className="px-6 py-3">Author</th>
                    <th className="px-6 py-3">Category</th>
                    <th className="px-6 py-3">Date</th>
                    <th className="px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {blogs.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                        No blogs found
                      </td>
                    </tr>
                  ) : (
                    blogs.map((b) => (
                      <tr key={b._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-semibold">{b.title}</td>
                        <td className="px-6 py-4">{b.authorUsername || b.author?.username || 'Unknown'}</td>
                        <td className="px-6 py-4">{b.category || 'Uncategorized'}</td>
                        <td className="px-6 py-4">
                          {new Date(b.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleEditBlog(b)}
                            className="text-indigo-600 hover:text-indigo-900 mr-4"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteBlog(b._id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              <Pagination 
                total={pagination.blogs.total} 
                page={pagination.blogs.page} 
                limit={pagination.blogs.limit} 
              />
            </div>
          </section>
        )}
      </main>

      {/* Edit User Dialog */}
      {isEditDialogOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Edit User</h2>
            <form onSubmit={handleUpdateUser}>
              <input
                type="text"
                name="username"
                value={currentUser.username || ""}
                onChange={handleUserInputChange}
                className="w-full mb-4 px-3 py-2 border rounded-lg"
                placeholder="Name"
              />
              <input
                type="email"
                name="email"
                value={currentUser.email || ""}
                onChange={handleUserInputChange}
                className="w-full mb-4 px-3 py-2 border rounded-lg"
                placeholder="Email"
              />
              <input
                type="text"
                name="role"
                value={currentUser.role || ""}
                onChange={handleUserInputChange}
                className="w-full mb-6 px-3 py-2 border rounded-lg"
                placeholder="Role"
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditDialogOpen(false)}
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Blog Dialog */}
      {isEditBlogDialogOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Edit Blog</h2>
            <form onSubmit={handleUpdateBlog}>
              <input
                type="text"
                name="title"
                value={currentBlog.title || ""}
                onChange={handleBlogInputChange}
                className="w-full mb-4 px-3 py-2 border rounded-lg"
                placeholder="Title"
              />
              <input
                type="text"
                name="category"
                value={currentBlog.category || ""}
                onChange={handleBlogInputChange}
                className="w-full mb-4 px-3 py-2 border rounded-lg"
                placeholder="Category"
              />
              <textarea
                name="content"
                value={currentBlog.content || ""}
                onChange={handleBlogInputChange}
                className="w-full mb-6 px-3 py-2 border rounded-lg"
                placeholder="Content"
                rows="4"
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditBlogDialogOpen(false)}
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
