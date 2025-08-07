import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';

function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Flex container: logo + menu/hamburger */}
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg font-bold"></span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Pokemon App</h1>
            </div>

            {/* Desktop menu */}
            <div className="hidden md:block">
              <ul className="flex space-x-8">
                <li>
                  <Link
                    to="/"
                    className="text-gray-900 hover:text-blue-700 font-medium"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/collections"
                    className="text-gray-900 hover:text-blue-700 font-medium"
                  >
                    Collections
                  </Link>
                </li>
              </ul>
            </div>

            {/* Hamburger button (only mobile) */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                type="button"
                className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
                aria-controls="navbar-default"
                aria-expanded={isMenuOpen}
              >
                <span className="sr-only">Open main menu</span>
                <svg
                  className="w-5 h-5"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 17 14"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M1 1h15M1 7h15M1 13h15"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden`}>
            <ul className="flex flex-col mt-4 space-y-2">
              <li>
                <Link
                  to="/"
                  className="block px-4 py-2 text-gray-900 hover:bg-gray-100"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/collections"
                  className="block px-4 py-2 text-gray-900 hover:bg-gray-100"
                >
                  Collections
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      <footer className="bg-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500">
            <p>Pokemon App @2023 All rights reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
