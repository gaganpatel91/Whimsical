import React from "react";

export const HomePage = () => {
  return (
    <div className="bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <img
            className="h-8"
            src="https://whimsical.com/favicon.ico"
            alt="Whimsical Logo"
          />
          <div className="space-x-6">
            <a href="#" className="text-gray-700 hover:text-indigo-600">Features</a>
            <a href="#" className="text-gray-700 hover:text-indigo-600">Pricing</a>
            <a href="#" className="text-gray-700 hover:text-indigo-600">Templates</a>
            <a href="#" className="text-gray-700 hover:text-indigo-600">Blog</a>
            <a href="#" className="text-gray-700 hover:text-indigo-600">Sign In</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-indigo-600 text-white text-center py-20">
        <h1 className="text-4xl font-bold mb-4">The all-in-one workspace you’ll love</h1>
        <p className="text-lg mb-6">Think it. Plan it. Build it. Without switching apps.</p>
        <a
          href="#"
          className="bg-white text-indigo-600 px-6 py-3 rounded-full text-lg font-semibold hover:bg-gray-100"
        >
          Get Started Free
        </a>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-semibold text-center mb-12">Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="text-center">
              <img
                className="mx-auto h-16"
                src="https://whimsical.com/assets/img/features/boards.svg"
                alt="Boards"
              />
              <h3 className="mt-4 text-xl font-semibold">Boards</h3>
              <p className="mt-2 text-gray-600">An infinite canvas for diagrams, wireframes, and whiteboards.</p>
            </div>
            <div className="text-center">
              <img
                className="mx-auto h-16"
                src="https://whimsical.com/assets/img/features/docs.svg"
                alt="Docs"
              />
              <h3 className="mt-4 text-xl font-semibold">Docs</h3>
              <p className="mt-2 text-gray-600">Clutter-free docs to align your team and move work forward.</p>
            </div>
            <div className="text-center">
              <img
                className="mx-auto h-16"
                src="https://whimsical.com/assets/img/features/projects.svg"
                alt="Projects"
              />
              <h3 className="mt-4 text-xl font-semibold">Projects</h3>
              <p className="mt-2 text-gray-600">An integrated project space for tasks, docs, and communication.</p>
            </div>
            <div className="text-center">
              <img
                className="mx-auto h-16"
                src="https://whimsical.com/assets/img/features/posts.svg"
                alt="Posts"
              />
              <h3 className="mt-4 text-xl font-semibold">Posts</h3>
              <p className="mt-2 text-gray-600">A mindful approach to team communication free from noise.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2025 Whimsical. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
