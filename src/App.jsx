"use client";

import { useState } from "react";
import { Toaster } from "react-hot-toast";
import {
  Navigation,
  ArrowRight,
  Truck,
  Activity,
  MapPin,
  Phone,
  Mail,
  Menu,
  X,
} from "react-feather";

const App = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-gray-300 text-dark scroll-smooth">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Navigation className="text-primary h-8 w-8" />
              <span className="ml-2 text-xl font-bold text-primary">
                CampusRide
              </span>
            </div>

            {/* Desktop Links */}
            <div className="hidden sm:flex sm:items-center space-x-8">
              <a
                href="#home"
                className="text-dark hover:text-primary px-3 py-2 font-medium"
              >
                Home
              </a>
              <a
                href="#book"
                className="text-dark hover:text-primary px-3 py-2 font-medium"
              >
                Book Ride
              </a>
              <a
                href="#history"
                className="text-dark hover:text-primary px-3 py-2 font-medium"
              >
                Ride History
              </a>
              <a
                href="#about"
                className="text-dark hover:text-primary px-3 py-2 font-medium"
              >
                About
              </a>
              <a
                href="#contact"
                className="text-dark hover:text-primary px-3 py-2 font-medium"
              >
                Contact
              </a>
            </div>

            {/* Sign In (desktop only) */}
            <div className="hidden sm:flex items-center">
              <button className="bg-primary text-white px-4 py-2 rounded-md font-medium hover:bg-opacity-90 transition">
                Sign In
              </button>
            </div>

            {/* Mobile Hamburger */}
            <div className="sm:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-dark focus:outline-none"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="sm:hidden bg-white shadow-md">
            <div className="px-4 pt-2 pb-4 space-y-2">
              <a
                href="#home"
                className="block text-dark hover:text-primary px-3 py-2 font-medium"
              >
                Home
              </a>
              <a
                href="#book"
                className="block text-dark hover:text-primary px-3 py-2 font-medium"
              >
                Book Ride
              </a>
              <a
                href="#history"
                className="block text-dark hover:text-primary px-3 py-2 font-medium"
              >
                Ride History
              </a>
              <a
                href="#about"
                className="block text-dark hover:text-primary px-3 py-2 font-medium"
              >
                About
              </a>
              <a
                href="#contact"
                className="block text-dark hover:text-primary px-3 py-2 font-medium"
              >
                Contact
              </a>
              <button className="w-full bg-primary text-white px-4 py-2 rounded-md font-medium hover:bg-opacity-90 transition">
                Sign In
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-gradient text-white">
        <div className="max-w-7xl mx-auto py-20 px-4 sm:py-32 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl">
            Affordable Campus Transportation
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl">
            Book subsidized shuttles, tricycles, and other rides across campus
            with just a few taps. Safe, fast, and built for students.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="#book"
              className="inline-flex text-gray-500 items-center justify-center px-6 py-3 text-base font-medium rounded-md text-primary bg-white hover:bg-opacity-90"
            >
              Book Your Ride Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center hover:bg-gray-400  px-6 py-3 text-base font-medium rounded-md border border-white hover:text-white hover:text-primary transition"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Book Ride Section */}
      <section id="book" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-dark sm:text-4xl text-center">
            Book a Ride
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto text-center">
            Choose your preferred ride option and reserve your seat instantly.
          </p>
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Shuttle card */}
            <div className="rounded-lg shadow-md border border-gray-200 overflow-hidden bg-white">
              <div className="px-6 py-8 sm:p-10 sm:pb-6">
                <div className="flex items-center">
                  <Truck className="h-10 w-10 text-primary" />
                  <h3 className="ml-3 text-2xl font-bold text-dark">
                    Inter-Campus Shuttle
                  </h3>
                </div>
                <div className="mt-6 flex items-baseline">
                  <span className="text-5xl font-extrabold">₦300</span>
                  <span className="ml-1 text-xl font-medium text-gray-500">
                    /ride
                  </span>
                </div>
                <p className="mt-4 text-lg text-gray-500">
                  Comfortable buses connecting all major campuses with multiple
                  stops and fixed schedules.
                </p>
                <ul className="mt-4 text-gray-600 list-disc pl-6 space-y-2">
                  <li>AC-cooled buses</li>
                  <li>Fixed stops every 20 minutes</li>
                  <li>Student discounts available</li>
                </ul>
              </div>
              <div className="px-6 pt-6 pb-8 bg-gray-50 sm:p-10 sm:pt-6">
                <button className="w-full px-6 py-3 rounded-md text-white bg-primary hover:bg-opacity-90">
                  Book Shuttle
                </button>
              </div>
            </div>

            {/* Keke card */}
            <div className="rounded-lg shadow-md border border-gray-200 overflow-hidden bg-white">
              <div className="px-6 py-8 sm:p-10 sm:pb-6">
                <div className="flex items-center">
                  <Activity className="h-10 w-10 text-secondary" />
                  <h3 className="ml-3 text-2xl font-bold text-dark">
                    Keke Napep
                  </h3>
                </div>
                <div className="mt-6 flex items-baseline">
                  <span className="text-5xl font-extrabold">₦100</span>
                  <span className="ml-1 text-xl font-medium text-gray-500">
                    /ride
                  </span>
                </div>
                <p className="mt-4 text-lg text-gray-500">
                  Quick tricycle rides for short distances within the main
                  campus. Flexible and fast!
                </p>
                <ul className="mt-4 text-gray-600 list-disc pl-6 space-y-2">
                  <li>Available 24/7 within campus</li>
                  <li>Ideal for short rides</li>
                  <li>Eco-friendly transport option</li>
                </ul>
              </div>
              <div className="px-6 pt-6 pb-8 bg-gray-50 sm:p-10 sm:pt-6">
                <button className="w-full px-6 py-3 rounded-md text-white bg-secondary hover:bg-opacity-90">
                  Book Keke
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ride History */}
      <section id="history" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-dark sm:text-4xl text-center">
            Your Ride History
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto text-center">
            Review your past rides, check details, and download receipts for
            expense tracking.
          </p>
          <div className="mt-10 space-y-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="flex justify-between items-center bg-white rounded-lg shadow p-4 hover:bg-gray-100 transition"
              >
                <div>
                  <p className="font-semibold">Ride #{i + 1}</p>
                  <p className="text-gray-500">Shuttle - Main Campus to Annex</p>
                  <p className="text-xs text-gray-400">Date: 2025-09-2{i}</p>
                </div>
                <span className="text-sm font-medium text-primary">₦300</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-dark sm:text-4xl">
            About CampusRide
          </h2>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            CampusRide was built to make transportation within and across
            campuses easier for students. With a mission to provide affordable,
            reliable, and eco-friendly transport options, we ensure students
            move safely and quickly without breaking the bank.
          </p>
          <p className="mt-4 text-lg text-gray-600 leading-relaxed">
            Whether you’re rushing to a lecture, heading to another faculty, or
            just going back to the hostel, CampusRide is your go-to solution.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-dark sm:text-4xl">
            Contact Us
          </h2>
          <p className="mt-4 text-xl text-gray-500">
            Have questions? Reach out to us anytime.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            <div className="flex flex-col items-center">
              <Phone className="h-8 w-8 text-primary" />
              <p className="mt-2 text-gray-600">+234 800 123 4567</p>
            </div>
            <div className="flex flex-col items-center">
              <Mail className="h-8 w-8 text-primary" />
              <p className="mt-2 text-gray-600">support@campusride.com</p>
            </div>
            <div className="flex flex-col items-center">
              <MapPin className="h-8 w-8 text-primary" />
              <p className="mt-2 text-gray-600">Main Campus, University Rd.</p>
            </div>
          </div>
          <form className="mt-10 grid gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border border-gray-300 rounded-md"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border border-gray-300 rounded-md"
            />
            <textarea
              placeholder="Message"
              className="w-full p-3 border border-gray-300 rounded-md h-32"
            ></textarea>
            <button className="bg-primary text-white px-6 py-3 rounded-md hover:bg-opacity-90">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white mt-16">
        <div className="max-w-7xl mx-auto py-12 px-4 grid grid-cols-2 gap-8 lg:grid-cols-4">
          <div>
            <h3 className="text-lg font-semibold">CampusRide</h3>
            <p className="mt-4 text-gray-400 text-sm">
              Affordable rides for students across campus. Reliable, safe, and
              fast.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-gray-400 text-sm">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#book">Book Ride</a>
              </li>
              <li>
                <a href="#history">Ride History</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Support</h3>
            <ul className="mt-4 space-y-2 text-gray-400 text-sm">
              <li>Help Center</li>
              <li>FAQs</li>
              <li>Terms & Conditions</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Contact</h3>
            <ul className="mt-4 space-y-2 text-gray-400 text-sm">
              <li>Email: support@campusride.com</li>
              <li>Phone: +234 800 123 4567</li>
              <li>Address: Main Campus, University Rd.</li>
            </ul>
          </div>
        </div>
      </footer>

      <Toaster />
    </div>
  );
};

export default App;
