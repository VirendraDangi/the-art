import { MapPin, Mail, Phone, Facebook, Instagram, Youtube, Twitter, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#1a2332] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-white rounded flex items-center justify-center">
                <span className="text-[#1a2332] font-bold text-lg">THE</span>
              </div>
              <span className="text-xl font-light tracking-wider">
                Art<span className="text-xs align-super"></span>
                <span className="block text-xs -mt-1 tracking-widest"></span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
            </p>
          </div>

          {/* Contact Fresh Art */}
          <div>
            <h3 className="text-[#ff4757] text-lg font-semibold mb-6">
              Contact THE Art
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Visit Our Location</p>
                  <p className="text-gray-400 text-sm">5th Street, 21st Floor, New York, USA</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Send Us Email</p>
                  <p className="text-gray-400 text-sm">admin@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Looking For Project</p>
                  <p className="text-gray-400 text-sm">+91-234-567-8900</p>
                </div>
              </div>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[#ff4757] text-lg font-semibold mb-6">
              Company
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Artists
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#ff4757] text-lg font-semibold mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              Copyright © 2024 <span className="text-[#ff4757] font-medium">THE Art </span> | All Rights Reserved
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Facebook className="w-4 h-4 text-[#1a2332]" />
              </a>
              <a href="#" className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Instagram className="w-4 h-4 text-[#1a2332]" />
              </a>
              <a href="#" className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Youtube className="w-4 h-4 text-[#1a2332]" />
              </a>
              <a href="#" className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <Twitter className="w-4 h-4 text-[#1a2332]" />
              </a>
              <a href="#" className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <MessageCircle className="w-4 h-4 text-[#1a2332]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;