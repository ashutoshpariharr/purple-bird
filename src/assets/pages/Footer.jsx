import React from 'react';
import { motion } from 'framer-motion';
import { 
  Leaf, 
  Phone, 
  Mail, 
  MapPin, 
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Heart,
  Shield,
  Truck,
  Award,
  ArrowUp,
  Clock
} from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    'Quick Links': [
      { name: 'Home', href: '#home' },
      { name: 'About Us', href: '#about' },
      { name: 'Products', href: '#products' },
      { name: 'Manufacturing', href: '#manufacturing' },
      { name: 'Testimonials', href: '#testimonials' },
      { name: 'Contact', href: '#contact' }
    ],
    'Products': [
      { name: 'Face Care', href: '#face-care' },
      { name: 'Hair Care', href: '#hair-care' },
      { name: 'Body Care', href: '#body-care' },
      { name: 'Ayurvedic Range', href: '#ayurvedic' },
      { name: 'Essential Oils', href: '#oils' },
      { name: 'Gift Sets', href: '#gifts' }
    ],
    'Support': [
      { name: 'Customer Care', href: '#support' },
      { name: 'Shipping Info', href: '#shipping' },
      { name: 'Returns & Refunds', href: '#returns' },
      { name: 'Size Guide', href: '#size-guide' },
      { name: 'Track Order', href: '#track' },
      { name: 'Bulk Orders', href: '#wholesale' }
    ],
    'Company': [
      { name: 'Our Story', href: '#story' },
      { name: 'Quality Promise', href: '#quality' },
      { name: 'Certifications', href: '#certifications' },
      { name: 'Press & Media', href: '#press' },
      { name: 'Careers', href: '#careers' },
      { name: 'Sustainability', href: '#sustainability' }
    ]
  };

  const features = [
    {
      icon: Shield,
      title: '100% Natural',
      description: 'Pure herbal ingredients'
    },
    {
      icon: Truck,
      title: 'Free Shipping',
      description: 'On orders above ₹500'
    },
    {
      icon: Award,
      title: 'Certified Quality',
      description: 'ISO & Ayush approved'
    },
    {
      icon: Heart,
      title: 'Cruelty Free',
      description: 'Never tested on animals'
    }
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', color: 'from-pink-400 to-purple-500', name: 'Instagram' },
    { icon: Facebook, href: '#', color: 'from-blue-500 to-blue-600', name: 'Facebook' },
    { icon: Twitter, href: '#', color: 'from-sky-400 to-blue-500', name: 'Twitter' },
    { icon: Youtube, href: '#', color: 'from-red-500 to-red-600', name: 'YouTube' }
  ];

  return (
    <footer className="bg-gradient-to-br from-green-900 via-green-800 to-pink-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute top-32 right-20 w-24 h-24 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-32 right-1/3 w-20 h-20 border border-white/20 rounded-full"></div>
      </div>

      {/* Features Section */}
      <div className="relative z-10 border-b border-white/20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-center space-x-4 group"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-pink-400 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">{feature.title}</h4>
                  <p className="text-green-100 text-sm">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-pink-400 rounded-full flex items-center justify-center">
                    <Leaf className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Mahakusum</h2>
                    <p className="text-green-100 text-sm">Herbal Cosmetics</p>
                  </div>
                </div>
                
                <p className="text-green-100 mb-6 leading-relaxed">
                  Discover the power of nature with our premium herbal cosmetics. 
                  Crafted with love and ancient wisdom for your natural beauty journey.
                </p>

                {/* Contact Info */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-green-300" />
                    <span className="text-green-100">+91 98765 43210</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-green-300" />
                    <span className="text-green-100">info@mahakusum.com</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-green-300 mt-0.5" />
                    <div className="text-green-100">
                      <p>123 Herbal Garden Street</p>
                      <p>Green Valley, Mumbai 400001</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-green-300" />
                    <div className="text-green-100">
                      <p>Mon-Sat: 9AM-7PM</p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex space-x-3">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-10 h-10 bg-gradient-to-r ${social.color} rounded-lg flex items-center justify-center hover:shadow-lg transition-all duration-300`}
                      title={social.name}
                    >
                      <social.icon className="w-5 h-5 text-white" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Links Sections */}
            {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
              <div key={category} className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                >
                  <h3 className="text-lg font-semibold mb-6 text-white">{category}</h3>
                  <ul className="space-y-3">
                    {links.map((link, index) => (
                      <li key={index}>
                        <a
                          href={link.href}
                          className="text-green-100 hover:text-white hover:translate-x-1 transition-all duration-300 inline-block"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="relative z-10 border-t border-white/20">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-between"
          >
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-semibold mb-2">Stay Updated</h3>
              <p className="text-green-100">Subscribe to get special offers and beauty tips!</p>
            </div>
            <div className="flex w-full md:w-auto max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-l-xl bg-white/10 border border-white/20 text-white placeholder-green-200 focus:outline-none focus:bg-white/20 transition-all duration-300"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-pink-500 rounded-r-xl hover:from-green-600 hover:to-pink-600 transition-all duration-300 font-medium"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-white/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-green-100 text-sm mb-4 md:mb-0">
              <p>&copy; 2025 Mahakusum Herbal Cosmetics. All rights reserved.</p>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <a href="#privacy" className="text-green-100 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-green-100 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#cookies" className="text-green-100 hover:text-white transition-colors">
                Cookie Policy
              </a>
              <motion.button
                onClick={scrollToTop}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-8 h-8 bg-gradient-to-r from-green-400 to-pink-400 rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-300"
                title="Back to top"
              >
                <ArrowUp className="w-4 h-4 text-white" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;