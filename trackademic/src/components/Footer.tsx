import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 md:w-6 md:h-6 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm md:text-xs leading-none">
                  T
                </span>
              </div>
              <span className="font-bold text-xl md:text-lg tracking-tight text-gray-900">
                Trackademic
              </span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed pr-4">
              Helping Sri Lankan students achieve their academic goals through
              smart tracking and analytics.
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-sm tracking-wider">
              Platform
            </h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>
                <Link
                  href="#features"
                  className="hover:text-blue-600 transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="#leaderboard"
                  className="hover:text-blue-600 transition-colors"
                >
                  Leaderboards
                </Link>
              </li>
              <li>
                <Link
                  href="/classes"
                  className="hover:text-blue-600 transition-colors"
                >
                  Find Classes
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-blue-600 transition-colors"
                >
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-sm tracking-wider">
              Support
            </h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>
                <Link
                  href="/help"
                  className="hover:text-blue-600 transition-colors"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="/teachers"
                  className="hover:text-blue-600 transition-colors"
                >
                  For Teachers
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-blue-600 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-sm tracking-wider">
              Legal
            </h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-blue-600 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-blue-600 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Trackademic. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a
              href="#"
              className="text-gray-400 hover:text-blue-600 transition-colors"
            >
              <span className="sr-only">Facebook</span>
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              <span className="sr-only">Twitter</span>
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-pink-600 transition-colors"
            >
              <span className="sr-only">Instagram</span>
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
