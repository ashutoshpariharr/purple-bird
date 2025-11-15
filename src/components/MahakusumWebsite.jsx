import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, Truck, Shirt, Store, Phone, Mail, MapPin, Menu, X, ArrowRight, Star, Users, Package } from 'lucide-react';

const PurpleBirdWebsite = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Toast state for Notify Me buttons
  const toastTimer = useRef(null);
  const [toast, setToast] = useState({ visible: false, message: '' });

  const handleNotify = (name = 'these products') => {
    // Show a friendly toast and auto-hide after a few seconds
    setToast({ visible: true, message: `Thanks — we'll inform you once ${name} are available.` });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast({ visible: false, message: '' }), 3500);
  };

  useEffect(() => {
    return () => { if (toastTimer.current) clearTimeout(toastTimer.current); };
  }, []);

  // Modal for Learn More on services
  const [modal, setModal] = useState({ open: false, title: '', body: '' });
  const openServiceModal = (service) => {
    setModal({ open: true, title: service.title, body: service.description + ' — More details coming soon.' });
  };
  const closeModal = () => setModal({ open: false, title: '', body: '' });

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });

  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setContactForm((s) => ({ ...s, [name]: value }));
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = contactForm;
    if (!name || !email || !message) {
      setToast({ visible: true, message: 'Please fill all required fields.' });
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast({ visible: false, message: '' }), 3000);
      return;
    }

    // Save to localStorage as a simple server-less storage so you can retrieve messages locally
    try {
      const key = 'contact_submissions';
      const prev = JSON.parse(localStorage.getItem(key) || '[]');
      const entry = { name, email, message, ts: new Date().toISOString() };
      prev.push(entry);
      localStorage.setItem(key, JSON.stringify(prev));
      console.log('Saved contact submission:', entry);
    } catch (err) {
      console.warn('Could not save contact submission', err);
    }

    // Open user's email client with a prefilled message so you receive it in your inbox
    const to = 'heypurplebird@gmail.com';
    const subject = `Website Contact: ${name}`;
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0AMessage:%0D%0A${message}%0D%0A%0D%0ASent from Purple Bird website`;
    const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = mailto;

    // Show toast confirmation
    setToast({ visible: true, message: 'Thanks — your message has been prepared. Check your email client to send.' });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast({ visible: false, message: '' }), 4000);

    // Reset form
    setContactForm({ name: '', email: '', message: '' });
  };

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll helper for on-page sections
  const smoothScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const services = [
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Dropshipping",
      description: "Global reach with zero inventory risk. We handle everything from sourcing to delivery.",
      color: "bg-gradient-to-br from-purple-500 to-pink-500"
    },
    {
      icon: <Store className="w-8 h-8" />,
      title: "Physical Store",
      description: "Visit our store in Bhadrauli, Bah, Agra for premium clothing collections.",
      color: "bg-gradient-to-br from-blue-500 to-purple-500"
    },
    {
      icon: <Shirt className="w-8 h-8" />,
      title: "Custom T-Shirt Printing",
      description: "Personalized designs with high-quality printing for individuals and businesses.",
      color: "bg-gradient-to-br from-pink-500 to-red-500"
    }
  ];

  const stats = [
    { number: "10K+", label: "Happy Customers", icon: <Users /> },
    { number: "50K+", label: "Orders Delivered", icon: <Package /> },
    { number: "4.9★", label: "Customer Rating", icon: <Star /> },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
      {/* Toast / alert for Notify Me */}
      <div className="fixed right-6 top-24 z-50 pointer-events-none">
        <div className={`max-w-sm bg-white/95 text-gray-900 px-5 py-3 rounded-xl shadow-xl transform transition-all duration-300 ${toast.visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`} role="status" aria-live="polite">
          <div className="font-semibold">{toast.message}</div>
        </div>
      </div>
      {/* Service Modal (Learn More) */}
      <div className={`fixed inset-0 z-40 transition-all ${modal.open ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!modal.open}>
        <div className={`absolute inset-0 bg-black/60 transition-opacity ${modal.open ? 'opacity-100' : 'opacity-0'}`} onClick={closeModal}></div>
        <div className={`max-w-2xl mx-auto bg-gray-900 rounded-2xl p-8 relative z-50 mt-24 shadow-2xl transform transition-all duration-300 ${modal.open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ marginLeft: 'auto', marginRight: 'auto' }} role="dialog" aria-modal="true">
          <button onClick={closeModal} className="absolute top-4 right-4 text-gray-300 hover:text-white">✕</button>
          <h3 className="text-2xl font-bold mb-3">{modal.title}</h3>
          <p className="text-gray-300 mb-6">{modal.body}</p>
          <div className="flex items-center gap-4">
            <button onClick={() => { handleNotify(modal.title); closeModal(); }} className="bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-2 rounded-full font-semibold">Notify Me</button>
            <button onClick={closeModal} className="px-4 py-2 border border-gray-700 rounded-md">Close</button>
          </div>
        </div>
      </div>
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-gray-900/80 backdrop-blur-lg border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <img src="./purple-logo.jpg" alt="Logo" className="w-10 h-10" />
            </div>

            <div className="hidden md:flex space-x-8">
              <a href="#home" className="hover:text-purple-400 transition-colors">Home</a>
              <a href="#services" className="hover:text-purple-400 transition-colors">Services</a>
              <a href="#products" className="hover:text-purple-400 transition-colors">Products</a>
              <a href="#about" className="hover:text-purple-400 transition-colors">About</a>
              <a href="#contact" className="hover:text-purple-400 transition-colors">Contact</a>
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-800 border-t border-purple-500/20">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 hover:text-purple-400">Home</a>
              <a href="#services" className="block px-3 py-2 hover:text-purple-400">Services</a>
              <a href="#products" className="block px-3 py-2 hover:text-purple-400">Products</a>
              <a href="#about" className="block px-3 py-2 hover:text-purple-400">About</a>
              <a href="#contact" className="block px-3 py-2 hover:text-purple-400">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section with Parallax */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-br from-purple-900 via-gray-900 to-pink-900"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`
          }}
        />

        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent animate-pulse">
            Purple Bird
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300 leading-relaxed">
            Your Ultimate Fashion Destination - From Dropshipping to Custom Prints
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => smoothScrollTo('products')} className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 rounded-full font-semibold hover:scale-105 transform transition-all duration-300 shadow-2xl hover:shadow-purple-500/25">
              Explore Collections
            </button>
            <button onClick={() => smoothScrollTo('custom-orders')} className="border-2 border-purple-500 px-8 py-4 rounded-full font-semibold hover:bg-purple-500/20 transition-all duration-300">
              Custom Orders
            </button>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 animate-bounce delay-300">
          <Shirt className="w-8 h-8 text-purple-400 opacity-60" />
        </div>
        <div className="absolute top-1/3 right-10 animate-bounce delay-700">
          <ShoppingBag className="w-8 h-8 text-pink-400 opacity-60" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center transform hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Orders - Coming Soon section */}
      <section id="custom-orders" className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 to-pink-900/10" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Custom Orders
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Personalized designs and bulk customization will be available soon. Tell us your requirements and we'll reach out.
          </p>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-8 border border-purple-500/10 inline-block">
            <div className="text-white text-lg mb-4">Coming Soon</div>
            <div className="text-gray-400 mb-6">We are building a custom orders experience — bulk quotes, design approvals and fast fulfillment.</div>
            <button onClick={() => handleNotify('custom orders')} className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full font-semibold hover:scale-105 transition-all duration-300">
              Notify Me
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 relative">
        <div
          className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-pink-900/20"
          style={{
            transform: `translateY(${scrollY * 0.2}px)`
          }}
        />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Our Services
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We offer comprehensive fashion solutions to meet all your clothing needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 hover:transform hover:scale-105 transition-all duration-500 border border-purple-500/20 hover:border-purple-500/50"
              >
                <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                <button onClick={() => openServiceModal(service)} className="flex items-center text-purple-400 hover:text-purple-300 font-semibold group-hover:translate-x-2 transition-all duration-300">
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section - Available Soon */}
      <section id="products" className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 to-pink-900/10" />

        {/* Large blurred background text */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="absolute transform -translate-y-8 text-center opacity-10 select-none">
            <div className="text-[6rem] md:text-[10rem] lg:text-[12rem] font-extrabold leading-none text-white blur-2xl tracking-tight transform-gpu" style={{ mixBlendMode: 'overlay' }}>
              Our Collections
            </div>
            <div className="mt-4 text-[1.2rem] md:text-[1.6rem] lg:text-[2rem] font-semibold text-white blur-lg max-w-4xl mx-auto">
              Curating premium fashion pieces. Coming soon — exclusive drops and seasonal collections.
            </div>
          </div>
        </div>

        {/* Floating particles - positioned away from content */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-32 left-10 w-3 h-3 bg-blue-400 rounded-full opacity-30 animate-bounce" style={{ animationDuration: '3s' }}></div>
          <div className="absolute top-48 right-10 w-2 h-2 bg-blue-300 rounded-full opacity-40 animate-bounce" style={{ animationDuration: '4s', animationDelay: '0.5s' }}></div>
          <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-blue-500 rounded-full opacity-30 animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '1s' }}></div>
          <div className="absolute bottom-48 right-1/3 w-3 h-3 bg-blue-400 rounded-full opacity-35 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1.5s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Our Collections
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Curating premium fashion pieces. Coming soon — exclusive drops and seasonal collections.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Street Style", desc: "Urban fashion essentials" },
              { name: "Premium Basics", desc: "Timeless wardrobe staples" },
              { name: "Limited Edition", desc: "Exclusive designer pieces" },
              { name: "Custom Prints", desc: "Your designs, our quality" }
            ].map((item, i) => (
              <div key={i} className="group relative">
                {/* Card */}
                <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-3xl p-6 overflow-hidden transform hover:scale-105 transition-all duration-500 border border-purple-500/20 hover:border-purple-500/50 h-full">
                  {/* Animated gradient background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-pink-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Glowing orb */}
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-20 blur-3xl group-hover:opacity-30 transition-opacity duration-500"></div>

                  {/* Content */}
                  <div className="relative z-10 flex flex-col h-full">
                    {/* Icon */}
                    <div className="w-full aspect-square bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 shadow-2xl group-hover:shadow-purple-500/50 transition-shadow duration-500 group-hover:rotate-3 transform">
                      <ShoppingBag className="w-12 h-12 text-white" />
                    </div>

                    {/* Badge */}
                    <div className="mb-4">
                      <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 text-xs font-bold text-gray-900 shadow-lg">
                        COMING SOON
                      </span>
                    </div>

                    {/* Text */}
                    <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                    <p className="text-sm text-gray-400 mb-6 flex-grow">{item.desc}</p>

                    {/* Button */}
                    <button onClick={() => handleNotify(item.name)} className="w-full bg-gray-700/50 hover:bg-purple-600 text-white py-3 rounded-xl font-semibold transition-all duration-300 border border-purple-500/20 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/25">
                      Notify Me
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 px-10 py-4 rounded-full font-semibold hover:scale-105 transform transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 text-lg">
              Join Waitlist
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Meet the Founder
              </h2>
              <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                Hi, I'm <span className="text-purple-400 font-semibold">Ajay Pratap Singh</span>, Founder and CEO of Purple Bird.
                With a passion for fashion and technology, I've built a comprehensive clothing business
                that serves customers both online and offline.
              </p>
              <p className="text-gray-300 mb-8 leading-relaxed">
                From our physical store in Bhadrauli, Agra, to global dropshipping operations and
                custom t-shirt printing services, we're committed to delivering quality fashion
                solutions that exceed expectations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => smoothScrollTo('contact')} className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full font-semibold hover:scale-105 transform transition-all duration-300">
                  Our Story
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl opacity-20 absolute inset-0 transform rotate-6"></div>
              <div className="w-full h-96 bg-gray-800 rounded-3xl flex items-center justify-center relative">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Ajay Pratap Singh</h3>
                  <p className="text-purple-400 font-semibold">Founder & CEO</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative">
        <div
          className="absolute inset-0 bg-gradient-to-r from-gray-900 to-purple-900/50"
          style={{
            transform: `translateY(${scrollY * 0.1}px)`
          }}
        />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-300">Ready to start your fashion journey? Let's connect!</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-center space-x-4 p-6 bg-gray-800/50 backdrop-blur-lg rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Phone</h3>
                  <p className="text-purple-400">+91 8750757544</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-6 bg-gray-800/50 backdrop-blur-lg rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Email</h3>
                  <p className="text-purple-400">heypurplebird@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-6 bg-gray-800/50 backdrop-blur-lg rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Address</h3>
                  <p className="text-purple-400">Bhadrauli, Bah, Agra,<br />Uttar Pradesh - 283113</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20">
              <form className="space-y-6" onSubmit={handleContactSubmit}>
                <div>
                  <input
                    type="text"
                    name="name"
                    value={contactForm.name}
                    onChange={handleContactChange}
                    placeholder="Your Name"
                    className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleContactChange}
                    placeholder="Your Email"
                    className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    value={contactForm.message}
                    onChange={handleContactChange}
                    placeholder="Your Message"
                    rows="4"
                    className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none transition-colors resize-none"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 py-3 rounded-lg font-semibold hover:scale-105 transform transition-all duration-300 shadow-2xl hover:shadow-purple-500/25"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-purple-500/20 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Purple Bird
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              Elevating fashion experiences across the globe
            </p>
            <p className="text-gray-500 text-sm">
              © 2025 Purple Bird. All rights reserved. | Developer and Designer Ashutosh Parihar
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PurpleBirdWebsite;