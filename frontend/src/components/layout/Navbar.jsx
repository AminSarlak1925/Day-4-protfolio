import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { Menu, X, ChevronRight, Zap, Box, Layers } from "lucide-react";
import logo from "../../assets/dark.png";

// Sub-Component: Desktop Nav Link
const NavItem = ({ to, children, isActive, hovered, setHovered }) => {
  return (
    <Link
      to={to}
      onMouseEnter={() => setHovered(to)}
      onMouseLeave={() => setHovered(null)}
      // FIX: inline-block ensures consistent positioning for the absolute elements
      className="relative inline-block px-4 py-2 text-sm font-medium transition-colors duration-300 text-slate-600 hover:text-slate-900"
    >
      {/* The Text */}
      <span
        className={`relative z-10 transition-colors duration-200 ${
          isActive ? "text-blue-600" : ""
        }`}
      >
        {children}
      </span>

      {/* Floating Pill Background (Hover) */}
      {hovered === to && (
        <motion.div
          layoutId="navbar-hover-pill"
          className="absolute inset-0 bg-blue-50/80 rounded-full -z-0"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        />
      )}

      {/* Active Underline Indicator */}
      {isActive && (
        <motion.div
          layoutId="navbar-active-dot"
          // FIX: Removed the 'layout' prop here to prevent conflict with layoutId during resize
          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-500 rounded-full mx-3"
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}
    </Link>
  );
};

// Sub-Component: Mobile Link Item
const MobileNavLink = ({ to, children, icon: Icon, onClick, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay }}
  >
    <Link
      to={to}
      onClick={onClick}
      className="group flex items-center justify-between p-4 rounded-xl bg-white/40 border border-white/40 hover:bg-white/60 active:scale-[0.98] transition-all backdrop-blur-sm"
    >
      <div className="flex items-center gap-4">
        <div className="p-2 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
          <Icon size={20} />
        </div>
        <span className="font-semibold text-slate-700">{children}</span>
      </div>
      <ChevronRight
        size={16}
        className="text-slate-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all"
      />
    </Link>
  </motion.div>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState(null);
  const location = useLocation();

  // Helper: check if path is active
  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return (
      location.pathname === path || location.pathname.startsWith(`${path}/`)
    );
  };

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  return (
    <>
      {/* MAIN NAVBAR */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "h-16 bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-sm"
            : "h-24 bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 h-full flex items-center justify-between">
          {/* Logo Area */}
          <Link to="/" className="flex items-center gap-3 group relative z-50">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
              <img
                src={logo}
                alt="Prism Logo"
                className="h-9 w-auto relative transform group-hover:rotate-12 transition-transform duration-500"
              />
            </div>
            <span
              className={`text-xl font-bold tracking-tight transition-colors ${
                scrolled ? "text-slate-800" : "text-slate-900"
              }`}
            >
              Prism<span className="text-blue-600">.io</span>
            </span>
          </Link>

          {/* Desktop Navigation (Center) */}
          <div className="hidden md:flex items-center gap-1 bg-white/10 backdrop-blur-sm p-1 rounded-full border border-white/10 shadow-sm">
            {/* FIX: LayoutGroup ensures Framer Motion understands these items are connected */}
            <LayoutGroup id="desktop-navbar">
              <NavItem
                to="/"
                isActive={isActive("/")}
                hovered={hoveredPath}
                setHovered={setHoveredPath}
              >
                Overview
              </NavItem>
              <NavItem
                to="/product"
                isActive={isActive("/product")}
                hovered={hoveredPath}
                setHovered={setHoveredPath}
              >
                Product
              </NavItem>
              <NavItem
                to="/pricing"
                isActive={isActive("/pricing")}
                hovered={hoveredPath}
                setHovered={setHoveredPath}
              >
                Pricing
              </NavItem>
              <NavItem
                to="/about"
                isActive={isActive("/about")}
                hovered={hoveredPath}
                setHovered={setHoveredPath}
              >
                About
              </NavItem>
            </LayoutGroup>
          </div>

          {/* Desktop Actions (Right) */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
              Log in
            </button>
            <button className="relative group overflow-hidden px-5 py-2 rounded-full bg-slate-900 text-white text-sm font-medium shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>

          {/* Hamburger Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden relative z-50 p-2 text-slate-800 focus:outline-none"
          >
            <div className="relative w-6 h-6">
              {/* Top Line */}
              <motion.span
                animate={
                  mobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }
                }
                className="absolute top-0 w-full h-0.5 bg-current rounded-full origin-center"
              />
              {/* Middle Line */}
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="absolute top-[10px] w-full h-0.5 bg-current rounded-full"
              />
              {/* Bottom Line */}
              <motion.span
                animate={
                  mobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }
                }
                className="absolute top-[20px] w-full h-0.5 bg-current rounded-full origin-center"
              />
            </div>
          </button>
        </div>
      </motion.nav>

      {/* MOBILE FULLSCREEN MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden bg-slate-50/90 backdrop-blur-[20px]"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200 rounded-full blur-[80px] opacity-40" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-200 rounded-full blur-[80px] opacity-40" />

            <div className="flex flex-col h-full pt-28 px-6 pb-10">
              <div className="flex-1 space-y-4">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 px-2">
                  Navigation
                </div>
                <MobileNavLink
                  to="/"
                  icon={Layers}
                  delay={0.1}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Overview
                </MobileNavLink>
                <MobileNavLink
                  to="/product"
                  icon={Box}
                  delay={0.2}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Product Features
                </MobileNavLink>
                <MobileNavLink
                  to="/pricing"
                  icon={Zap}
                  delay={0.3}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Pricing Plans
                </MobileNavLink>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <Link
                    to="/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block mt-8 p-6 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-xl shadow-blue-500/30"
                  >
                    <div className="text-2xl font-bold mb-1">Our Manifesto</div>
                    <p className="text-blue-100 text-sm">
                      Read about why we built Prism.
                    </p>
                  </Link>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-2 gap-4"
              >
                <button className="py-4 rounded-xl border border-slate-200 font-semibold text-slate-700 active:bg-slate-100">
                  Log In
                </button>
                <button className="py-4 rounded-xl bg-slate-900 text-white font-semibold shadow-lg active:scale-95 transition-transform">
                  Get Started
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
