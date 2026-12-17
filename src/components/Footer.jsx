import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => (
  <footer className="bg-white/80 backdrop-blur-sm shadow-[var(--shadow)] mx-2 p-2  rounded-2xl border-t border-[var(--light)]">
    <div className="container mx-auto py-8 px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        
        <div>
          <h3 className="font-bold text-lg text-[var(--dark)] mb-2">
            Restaurant Management
          </h3>
          <p className="text-sm text-[var(--secondary)]">
            The all-in-one solution to streamline your restaurant's operations, from orders to analytics.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg text-[var(--dark)] mb-2">
            Quick Links
          </h3>
          <ul className="md:flex md:space-x-2 text-sm">
            <li><a href="#" className="text-[var(--secondary)] hover:text-[var(--primary)] transition-colors">Dashboard</a></li>
            <li><a href="#" className="text-[var(--secondary)] hover:text-[var(--primary)] transition-colors">Features</a></li>
            <li><a href="#" className="text-[var(--secondary)] hover:text-[var(--primary)] transition-colors">Pricing</a></li>
            <li><a href="#" className="text-[var(--secondary)] hover:text-[var(--primary)] transition-colors">Support</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg text-[var(--dark)] mb-2">
            Connect With Us
          </h3>
          <div className="flex justify-center md:justify-start space-x-4">
            <a href="#" className="text-[var(--secondary)] hover:text-[var(--primary)] transition-colors">
              <FaFacebook size={20} />
            </a>
            <a href="#" className="text-[var(--secondary)] hover:text-[var(--primary)] transition-colors">
              <FaInstagram size={20} />
            </a>
            <a href="#" className="text-[var(--secondary)] hover:text-[var(--primary)] transition-colors">
              <FaTwitter size={20} />
            </a>
          </div>
        </div>
      </div>
      
      <div className="mt-8 pt-6 border-t border-[var(--light)] text-center text-sm text-[var(--secondary)]">
        © {new Date().getFullYear()} Restaurant Management. All rights reserved. Solapur, India.
      </div>
    </div>
  </footer>
);

export default Footer;