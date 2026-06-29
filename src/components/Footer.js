import Link from 'next/link';
import { FaUtensils, FaFacebook, FaTwitter, FaInstagram, FaGithub, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/50 border-t border-border mt-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Intro */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
              <FaUtensils className="h-5 w-5" />
              <span>Recipe<span className="text-foreground">Hub</span></span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Discover, cook, and share amazing recipes with food lovers worldwide. Join our community of food enthusiasts today.
            </p>
            {/* Social Links */}
            <div className="flex gap-4 mt-2">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200" aria-label="Facebook">
                <FaFacebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200" aria-label="Twitter">
                <FaTwitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200" aria-label="Instagram">
                <FaInstagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200" aria-label="GitHub">
                <FaGithub className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/browse" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                  Browse Recipes
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Recipes Categories */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/browse?category=Dessert" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                  Desserts
                </Link>
              </li>
              <li>
                <Link href="/browse?category=Main%20Course" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                  Main Courses
                </Link>
              </li>
              <li>
                <Link href="/browse?category=Breakfast" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                  Breakfasts
                </Link>
              </li>
              <li>
                <Link href="/browse?category=Beverage" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                  Beverages
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Contact Info</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <FaEnvelope className="text-primary h-4 w-4" />
                <span>support@recipehub.com</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <FaPhone className="text-primary h-4 w-4" />
                <span>+1 (555) 019-2834</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <FaMapMarkerAlt className="text-primary h-4 w-4" />
                <span>123 Culinary St, Food City, FC</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} RecipeHub. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors duration-200">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
