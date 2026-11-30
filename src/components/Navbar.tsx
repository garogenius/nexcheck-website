"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { getAssetPath } from "@/lib/assets";
import {
  ChevronDown,
  Menu,
  X,
  ShieldCheck,
  AlertTriangle,
  Building2,
  Repeat,
  Lock,
  Activity,
  Code2,
  BookOpen,
  Layers,
  Webhook,
  History,
  Compass,
  FileText,
  HelpCircle,
  LifeBuoy,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { SOLUTIONS_NAV, DEVELOPERS_NAV, RESOURCES_NAV } from "@/data/navigation";
import { DemoNoticeModal } from "@/components/DemoNoticeModal";

const ICON_MAP: Record<string, React.ElementType> = {
  ShieldCheck,
  AlertTriangle,
  Building2,
  Repeat,
  Lock,
  Activity,
  Code2,
  BookOpen,
  Layers,
  Webhook,
  History,
  Compass,
  FileText,
  HelpCircle,
  LifeBuoy,
};

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Close dropdown on outside click or escape
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close mobile menu and dropdowns on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const handleOpenAuthModal = (actionName: string) => {
    setModalAction(actionName);
    setModalOpen(true);
  };

  const toggleDropdown = (name: string) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
  };

  return (
    <>
      <header
        ref={navRef}
        className={`sticky top-0 z-50 transition-all duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80"
            : "bg-white/90 backdrop-blur-sm border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-8">
              <Link
                href="/"
                className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg p-1"
                aria-label="NexCheck Home"
              >
                <div className="relative h-10 w-44 sm:w-48 transition-transform group-hover:scale-[1.01]">
                  <Image
                    src={getAssetPath("/brand/logo-light.png")}
                    alt="NexCheck Logo"
                    fill
                    sizes="(max-width: 640px) 180px, 200px"
                    className="object-contain object-left"
                    priority
                  />
                </div>
              </Link>

              {/* Desktop Nav Items */}
              <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
                <Link
                  href="/"
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    pathname === "/"
                      ? "text-[#155EEF] font-semibold bg-blue-50/60"
                      : "text-slate-700 hover:text-[#10234A] hover:bg-slate-50"
                  }`}
                >
                  Home
                </Link>

                {/* Solutions Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => toggleDropdown("solutions")}
                    onMouseEnter={() => setActiveDropdown("solutions")}
                    className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      pathname.startsWith("/solutions")
                        ? "text-[#155EEF] font-semibold bg-blue-50/60"
                        : "text-slate-700 hover:text-[#10234A] hover:bg-slate-50"
                    }`}
                    aria-expanded={activeDropdown === "solutions"}
                    aria-haspopup="true"
                  >
                    Solutions
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        activeDropdown === "solutions" ? "rotate-180 text-blue-600" : "text-slate-400"
                      }`}
                    />
                  </button>

                  {activeDropdown === "solutions" && (
                    <div
                      onMouseLeave={() => setActiveDropdown(null)}
                      className="absolute top-full left-0 w-[580px] mt-1 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-4 transition-all duration-200 animate-in fade-in slide-in-from-top-2"
                    >
                      <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100 px-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Platform Solutions
                        </span>
                        <Link
                          href="/solutions"
                          className="text-xs font-semibold text-[#155EEF] hover:text-[#1048C6] flex items-center gap-1"
                          onClick={() => setActiveDropdown(null)}
                        >
                          View All Solutions <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {SOLUTIONS_NAV.map((item) => {
                          const IconComp = ICON_MAP[item.iconName || "ShieldCheck"] || ShieldCheck;
                          const isActive = pathname === item.href;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setActiveDropdown(null)}
                              className={`flex items-start gap-3 p-2.5 rounded-xl transition-all group ${
                                isActive ? "bg-blue-50/80 text-[#155EEF]" : "hover:bg-slate-50"
                              }`}
                            >
                              <div
                                className={`p-2 rounded-lg transition-colors ${
                                  isActive
                                    ? "bg-blue-600 text-white"
                                    : "bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-[#155EEF]"
                                }`}
                              >
                                <IconComp className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-slate-900 group-hover:text-[#155EEF] flex items-center gap-1.5">
                                  {item.title}
                                </div>
                                <div className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                                  {item.description}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                      <div className="mt-3 p-3 bg-[#F5F8FF] rounded-xl border border-blue-100 flex items-center justify-between">
                        <div className="text-xs text-slate-600">
                          <span className="font-semibold text-[#10234A]">Need custom banking integration?</span> Speak with our enterprise solutions team.
                        </div>
                        <Link
                          href="/contact?type=enterprise"
                          className="text-xs font-semibold text-[#155EEF] hover:underline whitespace-nowrap ml-3"
                          onClick={() => setActiveDropdown(null)}
                        >
                          Contact Sales &rarr;
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Developers Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => toggleDropdown("developers")}
                    onMouseEnter={() => setActiveDropdown("developers")}
                    className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      pathname.startsWith("/developers")
                        ? "text-[#155EEF] font-semibold bg-blue-50/60"
                        : "text-slate-700 hover:text-[#10234A] hover:bg-slate-50"
                    }`}
                    aria-expanded={activeDropdown === "developers"}
                    aria-haspopup="true"
                  >
                    Developers
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        activeDropdown === "developers" ? "rotate-180 text-blue-600" : "text-slate-400"
                      }`}
                    />
                  </button>

                  {activeDropdown === "developers" && (
                    <div
                      onMouseLeave={() => setActiveDropdown(null)}
                      className="absolute top-full left-0 w-[500px] mt-1 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-4 transition-all duration-200 animate-in fade-in slide-in-from-top-2"
                    >
                      <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100 px-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Developer Ecosystem
                        </span>
                        <Link
                          href="/developers/documentation"
                          className="text-xs font-semibold text-[#155EEF] hover:text-[#1048C6] flex items-center gap-1"
                          onClick={() => setActiveDropdown(null)}
                        >
                          API Reference <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5">
                        {DEVELOPERS_NAV.map((item) => {
                          const IconComp = ICON_MAP[item.iconName || "Code2"] || Code2;
                          const isActive = pathname === item.href;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setActiveDropdown(null)}
                              className={`flex items-start gap-3 p-2.5 rounded-xl transition-all group ${
                                isActive ? "bg-blue-50/80 text-[#155EEF]" : "hover:bg-slate-50"
                              }`}
                            >
                              <div
                                className={`p-2 rounded-lg transition-colors ${
                                  isActive
                                    ? "bg-blue-600 text-white"
                                    : "bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-[#155EEF]"
                                }`}
                              >
                                <IconComp className="w-4 h-4" />
                              </div>
                              <div className="flex-1">
                                <div className="text-sm font-semibold text-slate-900 group-hover:text-[#155EEF] flex items-center gap-2">
                                  {item.title}
                                  {item.badge && (
                                    <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-emerald-100 text-emerald-700">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <div className="text-xs text-slate-500 mt-0.5">
                                  {item.description}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Direct Links */}
                <Link
                  href="/pricing"
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    pathname === "/pricing"
                      ? "text-[#155EEF] font-semibold bg-blue-50/60"
                      : "text-slate-700 hover:text-[#10234A] hover:bg-slate-50"
                  }`}
                >
                  Pricing
                </Link>

                {/* Resources Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => toggleDropdown("resources")}
                    onMouseEnter={() => setActiveDropdown("resources")}
                    className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      pathname.startsWith("/resources")
                        ? "text-[#155EEF] font-semibold bg-blue-50/60"
                        : "text-slate-700 hover:text-[#10234A] hover:bg-slate-50"
                    }`}
                    aria-expanded={activeDropdown === "resources"}
                    aria-haspopup="true"
                  >
                    Resources
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        activeDropdown === "resources" ? "rotate-180 text-blue-600" : "text-slate-400"
                      }`}
                    />
                  </button>

                  {activeDropdown === "resources" && (
                    <div
                      onMouseLeave={() => setActiveDropdown(null)}
                      className="absolute top-full left-0 w-[460px] mt-1 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-4 transition-all duration-200 animate-in fade-in slide-in-from-top-2"
                    >
                      <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100 px-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Insights & Help
                        </span>
                        <Link
                          href="/resources"
                          className="text-xs font-semibold text-[#155EEF] hover:text-[#1048C6] flex items-center gap-1"
                          onClick={() => setActiveDropdown(null)}
                        >
                          All Resources <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5">
                        {RESOURCES_NAV.map((item) => {
                          const IconComp = ICON_MAP[item.iconName || "FileText"] || FileText;
                          const isActive = pathname === item.href;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setActiveDropdown(null)}
                              className={`flex items-start gap-3 p-2.5 rounded-xl transition-all group ${
                                isActive ? "bg-blue-50/80 text-[#155EEF]" : "hover:bg-slate-50"
                              }`}
                            >
                              <div
                                className={`p-2 rounded-lg transition-colors ${
                                  isActive
                                    ? "bg-blue-600 text-white"
                                    : "bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-[#155EEF]"
                                }`}
                              >
                                <IconComp className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-slate-900 group-hover:text-[#155EEF]">
                                  {item.title}
                                </div>
                                <div className="text-xs text-slate-500 mt-0.5">
                                  {item.description}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <Link
                  href="/about"
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    pathname === "/about"
                      ? "text-[#155EEF] font-semibold bg-blue-50/60"
                      : "text-slate-700 hover:text-[#10234A] hover:bg-slate-50"
                  }`}
                >
                  About
                </Link>
              </nav>
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleOpenAuthModal("Sign In")}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-[#10234A] hover:bg-slate-100/80 rounded-lg transition-colors"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => handleOpenAuthModal("Get Started Free")}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#155EEF] hover:bg-[#1048C6] active:bg-[#0d3ea8] rounded-xl shadow-sm transition-all shadow-blue-500/20 hover:shadow-blue-500/30"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-20 bottom-0 bg-white z-40 overflow-y-auto border-t border-slate-200 p-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="space-y-1">
                <Link
                  href="/"
                  className="block px-3 py-2.5 text-base font-medium rounded-lg text-slate-900 hover:bg-slate-50"
                >
                  Home
                </Link>

                <div className="pt-2 pb-1">
                  <div className="px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Solutions
                  </div>
                  <div className="mt-2 space-y-1">
                    {SOLUTIONS_NAV.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#155EEF] hover:bg-slate-50 rounded-lg"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-2 pb-1">
                  <div className="px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Developers
                  </div>
                  <div className="mt-2 space-y-1">
                    {DEVELOPERS_NAV.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#155EEF] hover:bg-slate-50 rounded-lg"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  href="/pricing"
                  className="block px-3 py-2.5 text-base font-medium rounded-lg text-slate-900 hover:bg-slate-50"
                >
                  Pricing
                </Link>

                <div className="pt-2 pb-1">
                  <div className="px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Resources
                  </div>
                  <div className="mt-2 space-y-1">
                    {RESOURCES_NAV.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#155EEF] hover:bg-slate-50 rounded-lg"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  href="/why-nexcheck"
                  className="block px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#155EEF] hover:bg-slate-50 rounded-lg"
                >
                  Why NexCheck
                </Link>
                <Link
                  href="/how-it-works"
                  className="block px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#155EEF] hover:bg-slate-50 rounded-lg"
                >
                  How It Works
                </Link>
                <Link
                  href="/industries"
                  className="block px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#155EEF] hover:bg-slate-50 rounded-lg"
                >
                  Industries
                </Link>
                <Link
                  href="/about"
                  className="block px-3 py-2.5 text-base font-medium rounded-lg text-slate-900 hover:bg-slate-50"
                >
                  About Us
                </Link>
                <Link
                  href="/contact"
                  className="block px-3 py-2.5 text-base font-medium rounded-lg text-slate-900 hover:bg-slate-50"
                >
                  Contact Sales
                </Link>
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="pt-6 border-t border-slate-200 space-y-3">
              <button
                type="button"
                onClick={() => handleOpenAuthModal("Sign In")}
                className="w-full py-3 text-center text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => handleOpenAuthModal("Get Started Free")}
                className="w-full py-3 text-center text-sm font-semibold text-white bg-[#155EEF] hover:bg-[#1048C6] rounded-xl shadow-sm"
              >
                Get Started Free &rarr;
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Demo Modal for Sign In / Get Started actions */}
      <DemoNoticeModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        actionName={modalAction}
      />
    </>
  );
}
