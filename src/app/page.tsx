"use client";

import Image from "next/image";
import Link from "next/link";
import type { SVGProps } from "react";
import { useEffect, useState } from "react";
import DemoModal from "@/components/DemoModal";
import DemoHubButton from "@/components/DemoHubButton";
import HeroMotion from "@/components/HeroMotion";
import FeatureShowcase from "@/components/FeatureShowcase";
import CompleteFeatureMatrix from "@/components/CompleteFeatureMatrix";
import CompetitorComparison from "@/components/CompetitorComparison";
import WhyChooseSection from "@/components/WhyChooseSection";
import { Footer } from "@/components/Footer";
import { BorderBeam } from "@/components/ui/border-beam";
import {
  FadeIn,
  SlideUp,
  ScaleUp,
  StaggerContainer,
  StaggerItem,
} from "@/components/ScrollAnimation";

const browserInstallButtons = [
  {
    name: "Chrome",
    icon: "/images/browsers/chrome.svg",
    url: "https://chromewebstore.google.com/detail/aiworkspace-pro/mngeddjcngpcdakdhfcbaefeonmmeomg",
    primary: true,
  },
  {
    name: "Edge",
    icon: "/images/browsers/edge.svg",
    url: "https://microsoftedge.microsoft.com/addons/detail/aiworkspace-pro/kbdckiagphjeldfdfeobdhcajkpidong",
  },
  {
    name: "Firefox",
    icon: "/images/browsers/firefox.svg",
    url: "https://addons.mozilla.org/en-GB/firefox/addon/aiworkspace-pro/",
  },
];

// Browser detection function
function detectBrowser() {
  if (typeof window === "undefined") return "chrome";

  const userAgent = navigator.userAgent.toLowerCase();

  // Check for Edge (must be before Chrome check as Edge includes Chrome in UA)
  if (userAgent.includes("edg/") || userAgent.includes("edge/")) {
    return "edge";
  }

  // Check for Firefox
  if (userAgent.includes("firefox")) {
    return "firefox";
  }

  // Default to Chrome (includes Chrome, Brave, Opera, and other Chromium browsers)
  return "chrome";
}

// Get install URL based on detected browser
function getBrowserInstallUrl() {
  const browser = detectBrowser();

  switch (browser) {
    case "edge":
      return "https://microsoftedge.microsoft.com/addons/detail/aiworkspace-pro/kbdckiagphjeldfdfeobdhcajkpidong";
    case "firefox":
      return "https://addons.mozilla.org/en-GB/firefox/addon/aiworkspace-pro/";
    case "chrome":
    default:
      return "https://chromewebstore.google.com/detail/aiworkspace-pro/mngeddjcngpcdakdhfcbaefeonmmeomg";
  }
}

const CWS_URL =
  "https://chromewebstore.google.com/detail/ai-workspace-pro-chatgpt/mngeddjcngpcdakdhfcbaefeonmmeomg";
const CWS_REVIEWS_URL = `${CWS_URL}/reviews`;

const testimonials = [
  {
    quote:
      "AI Workspace Pro is a powerful productivity extension that enhances the ChatGPT experience. With an intuitive sidebar and organized prompt manager, it helps users save, categorize, and quickly access prompts, boosting efficiency. The clean interface and smart workflow tools make repetitive tasks faster and smoother. Ideal for professionals and frequent users, it significantly improves productivity and overall AI interaction.",
    name: "Lazar Antic",
    role: "",
    date: "Feb 23, 2026",
    rating: 5,
    verified: true,
  },
  {
    quote:
      "AI Workspace Pro is a solid productivity booster for anyone who uses ChatGPT regularly. The prompt manager makes it easy to organize and reuse prompts across different projects, and the sidebar workspace keeps everything accessible without leaving the page. I like how it structures conversations into folders so nothing gets lost. The trimming feature for long threads is particularly useful. A well-thought-out tool that genuinely improves the ChatGPT workflow.",
    name: "Gimme Video",
    role: "",
    date: "Feb 21, 2026",
    rating: 5,
    verified: true,
  },
  {
    quote:
      "If you use ChatGPT, Gemini or Grok frequently this is a must-have — it helps you a lot with your prompts, workflow, organization and AI performance. It might be hard to understand how to use the extension at first but when you learn it, it becomes essential for AI conversations. Also the pro plans are really worth it.",
    name: "Deniz",
    role: "",
    date: "Feb 23, 2026",
    rating: 4,
    verified: true,
  },
  {
    quote:
      "This extension is a must-have for AI power users; it's polished, free for core features, and boosts productivity massively.",
    name: "Fargin tech",
    role: "",
    date: "Jan 30, 2026",
    rating: 5,
    verified: true,
  },
  {
    quote: "This should honestly be built into Chrome.",
    name: "Pataxó Tupiniquim",
    role: "",
    date: "Jan 24, 2026",
    rating: 5,
    verified: true,
  },
  {
    quote: "Really good balance of features vs. simplicity.",
    name: "Siim Liimand",
    role: "",
    date: "Jan 24, 2026",
    rating: 5,
    verified: true,
  },
];

const carouselSlides = [
  {
    src: "/images/carousel/BrandBird 2025-11-20 11.36.08.png",
    alt: "ChatGPT prompt library management interface showing organized prompt templates with folders, categories, and search functionality for AI power users",
  },
  {
    src: "/images/carousel/BrandBird 2025-11-20 12.01.36.png",
    alt: "ChatGPT Chrome extension advanced features including conversation history, notes manager, and AI-generated image gallery with export tools",
  },
  {
    src: "/images/carousel/BrandBird 2025-11-20 12.01.58.png",
    alt: "AI Workspace custom workspace management dashboard with folder organization system for organizing ChatGPT conversations and prompts by project",
  },
  {
    src: "/images/carousel/BrandBird 2025-11-20 12.04.10.png",
    alt: "ChatGPT extension custom settings panel with dark theme, multi-language support, and personalization options for enhanced productivity",
  },
  {
    src: "/images/carousel/BrandBird 2025-11-20 19.37.47.png",
    alt: "ChatGPT prompt templates library with reusable prompts, custom variables, and organized categories for AI productivity automation",
  },
  {
    src: "/images/carousel/BrandBird 2025-11-20 19.38.41.png",
    alt: "ChatGPT conversation organization with hierarchical folder structure, tags, and advanced search filters for efficient workflow management",
  },
  {
    src: "/images/carousel/BrandBird 2025-11-20 19.39.10.png",
    alt: "AI Workspace intelligent folder system with nested folders, color coding, and drag-drop organization for ChatGPT conversations",
  },
  {
    src: "/images/carousel/BrandBird 2025-11-20 19.39.38.png",
    alt: "Advanced search and filter functionality for ChatGPT conversations with keyword search, date filters, and smart categorization",
  },
  {
    src: "/images/carousel/BrandBird 2025-11-20 19.40.43.png",
    alt: "ChatGPT export options with one-click export to Markdown, JSON, TXT, and PDF formats for conversation backup and sharing",
  },
  {
    src: "/images/carousel/BrandBird 2025-11-20 19.43.13.png",
    alt: "Comprehensive settings and customization panel for ChatGPT extension with theme options, shortcuts, and privacy controls",
  },
  {
    src: "/images/carousel/BrandBird 2025-11-20 19.46.23.png",
    alt: "ChatGPT data management with encrypted vault storage, AES-256 security, and local-only data storage for privacy protection",
  },
  {
    src: "/images/carousel/BrandBird 2025-11-20 19.46.47.png",
    alt: "Multi-platform AI integration options supporting ChatGPT, Claude, and Grok with unified prompt management across platforms",
  },
  {
    src: "/images/carousel/BrandBird 2025-11-20 19.47.27.png",
    alt: "Advanced ChatGPT productivity tools including bulk actions, batch processing, and automation features for power users",
  },
  {
    src: "/images/carousel/BrandBird 2025-11-20 19.47.59.png",
    alt: "ChatGPT extension customization panel with interface themes, layout options, and personalized workspace configurations",
  },
  {
    src: "/images/carousel/BrandBird 2025-11-20 19.48.31.png",
    alt: "Complete overview of AI Workspace ChatGPT Chrome extension showing all features, tools, and organization capabilities in one interface",
  },
];

export default function Home() {
  const [installUrl, setInstallUrl] = useState("");
  const [activeSection, setActiveSection] = useState("");
  const [activeBlobSections, setActiveBlobSections] = useState<Set<string>>(
    () => new Set(["hero"]),
  );
  const [currentCarouselSlide, setCurrentCarouselSlide] = useState(0);
  const [isCarouselHovered, setIsCarouselHovered] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tangentVideoOpen, setTangentVideoOpen] = useState(false);

  useEffect(() => {
    setInstallUrl(getBrowserInstallUrl());

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["features", "pricing"];
      let current = "";

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const sectionIds = [
      "hero",
      "features",
      "showcase",
      "testimonials",
      "pricing",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        setActiveBlobSections((previous) => {
          const next = new Set(previous);

          for (const entry of entries) {
            const sectionId = (entry.target as HTMLElement).id;
            if (!sectionId) continue;

            if (entry.isIntersecting) {
              next.add(sectionId);
            } else {
              next.delete(sectionId);
            }
          }

          return next;
        });
      },
      {
        rootMargin: "220px 0px",
        threshold: 0,
      },
    );

    for (const sectionId of sectionIds) {
      const sectionElement = document.getElementById(sectionId);
      if (sectionElement) {
        observer.observe(sectionElement);
      }
    }

    return () => observer.disconnect();
  }, []);

  const isBlobSectionActive = (sectionId: string) =>
    activeBlobSections.has(sectionId);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    const handleVisibilityChange = () => {
      setIsPageVisible(!document.hidden);
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    handleVisibilityChange();

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("matchMedia" in window)) {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const carouselSlideCount = carouselSlides.length;
  const isCarouselInView = isBlobSectionActive("showcase");
  const shouldAutoplayCarousel =
    isCarouselInView &&
    isPageVisible &&
    !isCarouselHovered &&
    !prefersReducedMotion;

  useEffect(() => {
    if (!shouldAutoplayCarousel) {
      return;
    }

    const autoplayInterval = window.setInterval(() => {
      setCurrentCarouselSlide(
        (previousSlide) => (previousSlide + 1) % carouselSlideCount,
      );
    }, 5000);

    return () => {
      window.clearInterval(autoplayInterval);
    };
  }, [shouldAutoplayCarousel, carouselSlideCount]);

  const goToCarouselSlide = (index: number) => {
    setCurrentCarouselSlide((index + carouselSlideCount) % carouselSlideCount);
  };

  const isSlideWithinRenderWindow = (slideIndex: number) => {
    const distance = Math.abs(slideIndex - currentCarouselSlide);
    const circularDistance = Math.min(distance, carouselSlideCount - distance);
    return circularDistance <= 2;
  };

  return (
    <div
      style={{ background: "var(--color-bg-primary)" }}
      className="text-slate-100"
    >
      {/* Demo Modal */}
      <DemoModal />
      {/* Client-only interaction handler */}
      <ScriptHandler />
      {/* Navigation Header */}
      <nav
        className={`site-nav sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "shadow-lg" : ""
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
          <div className="flex h-16 items-center justify-between">
            <a
              href="#"
              className="flex items-center gap-3 cursor-pointer transition-opacity hover:opacity-80"
            >
              <Image
                src="/images/logo-dark.svg"
                alt="AI Workspace Logo"
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <span
                className="text-xl font-semibold"
                style={{ color: "var(--color-text)" }}
              >
                AI Workspace
              </span>
            </a>
            <div className="hidden items-center gap-8 md:flex">
              <a
                href="#features"
                className={`nav-link transition-colors ${
                  activeSection === "features" ? "!text-cyan-400" : ""
                }`}
              >
                Features
              </a>
              <a
                href="#pricing"
                className={`nav-link transition-colors ${
                  activeSection === "pricing" ? "!text-cyan-400" : ""
                }`}
              >
                Pricing
              </a>
              <Link href="/guides" className="nav-link">
                Guides
              </Link>
              <Link href="/blog" className="nav-link">
                Blog
              </Link>
              <a
                href={installUrl || "#pricing"}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-cta"
              >
                Get started free
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-slate-300 hover:text-white cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-slate-900/95 backdrop-blur-lg border-b border-white/10 p-6 flex flex-col gap-4 shadow-2xl animate-in slide-in-from-top-5">
            <a
              href="#features"
              className="text-lg font-medium text-slate-300 hover:text-cyan-400 py-2 cursor-pointer"
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-lg font-medium text-slate-300 hover:text-cyan-400 py-2 cursor-pointer"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </a>
            <Link
              href="/guides"
              className="text-lg font-medium text-slate-300 hover:text-cyan-400 py-2 cursor-pointer"
              onClick={() => setMobileMenuOpen(false)}
            >
              Guides
            </Link>
            <Link
              href="/blog"
              className="text-lg font-medium text-slate-300 hover:text-cyan-400 py-2 cursor-pointer"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <a
              href={installUrl || "#pricing"}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-base font-bold text-white shadow-lg shadow-cyan-500/20 cursor-pointer"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get started free
            </a>
          </div>
        )}
      </nav>

      <main>
        <section
          id="hero"
          className="hero-section relative isolate overflow-hidden min-h-[90vh] flex items-center"
        >
          {/* Premium Background Effects */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            {/* Ambient hero background video */}
            <video
              src="/videos/hero-chaos-to-order.mp4"
              poster="/videos/hero-chaos-to-order-poster.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-60 xl:opacity-20"
            />
            {/* Legibility scrim — dark on the left (text) clearing toward the video on the right */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/25" />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-transparent to-slate-950/85" />
            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.15]" />

            {/* Animated Blobs */}
            <div
              className={`absolute top-[-10%] left-[20%] w-[600px] h-[600px] rounded-full opacity-20 blur-[120px] animate-blob blob-gated ${isBlobSectionActive("hero") ? "blob-active" : ""}`}
              style={{
                background:
                  "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
              }}
            />
            <div
              className={`absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] rounded-full opacity-15 blur-[100px] animate-blob animation-delay-2000 blob-gated ${isBlobSectionActive("hero") ? "blob-active" : ""}`}
              style={{
                background:
                  "radial-gradient(circle, var(--color-text-blue-accent) 0%, transparent 70%)",
              }}
            />
            <div
              className={`absolute top-[40%] left-[-10%] w-[400px] h-[400px] rounded-full opacity-10 blur-[80px] animate-blob animation-delay-4000 blob-gated ${isBlobSectionActive("hero") ? "blob-active" : ""}`}
              style={{
                background:
                  "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 pb-16 pt-20 md:px-10 lg:px-16 xl:flex-row xl:items-start xl:gap-10">
            <div className="relative flex max-w-2xl flex-col gap-10 xl:flex-shrink-0">
              <SlideUp className="w-full space-y-6" delay={0.1}>
                {/* Social Proof Bar - First thing they see */}
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  {/* Multi-platform badge - key differentiator */}
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10">
                    <span className="text-purple-300 font-medium">
                      ChatGPT · Claude · Grok
                    </span>
                  </div>
                  {/* Rating badge */}
                  <a
                    href={CWS_REVIEWS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-yellow-500/30 bg-yellow-500/10 hover:bg-yellow-500/20 transition-colors"
                    title="View all reviews on Chrome Web Store"
                  >
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < 4 ? "fill-current" : "fill-current opacity-60"
                          }`}
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="font-semibold text-yellow-200">4.5</span>
                    <span className="text-slate-400">on Chrome Web Store</span>
                    <span className="text-slate-500 text-xs">(34)</span>
                  </a>
                </div>

                {/* SEO-Optimized H1 Headline */}
                <h1
                  className="hero-title text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
                  style={{
                    color: "var(--color-text)",
                    lineHeight: "1.15",
                  }}
                >
                  <span className="block text-5xl sm:text-6xl lg:text-7xl">
                    <span className="text-white">#1 ChatGPT Extension – </span>
                    <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                      Everything ChatGPT Should Have Built In.
                    </span>
                  </span>
                </h1>

                {/* One-liner value prop */}
                <div className="space-y-4 max-w-2xl">
                  <p className="hero-subtitle text-xl leading-relaxed text-slate-300">
                    The all-in-one{" "}
                    <span className="text-white font-semibold">
                      Chrome extension for ChatGPT
                    </span>{" "}
                    to{" "}
                    <span className="text-white font-semibold">
                      organize, structure, and export
                    </span>{" "}
                    everything you do with AI — folders, tags, full-text
                    search, a{" "}
                    <a
                      href="#features"
                      className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-500/30 hover:decoration-cyan-400 transition-colors"
                    >
                      powerful prompt library
                    </a>
                    , highlights, an image gallery, and one-click exports.
                    Workspaces keep every client and project cleanly separated.
                  </p>

                  <p className="text-lg font-medium text-cyan-400">
                    Built for freelancers, consultants, creators, and
                    developers who rely on AI every day.
                  </p>

                  {/* Feature List */}
                  <ul className="grid grid-cols-1 gap-y-3 pt-4">
                    {[
                      "Organize chats into nested folders with tags & instant search",
                      "Save, reuse & optimize your best prompts in one library",
                      "Highlight key answers & navigate long chats instantly",
                      "Export any conversation to Markdown, PDF, JSON or TXT",
                      "Separate workspaces for every client, project & idea",
                    ].map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-lg text-slate-300"
                      >
                        <div className="p-1 rounded-full bg-emerald-500/10">
                          <svg
                            className="w-5 h-5 text-emerald-400 flex-shrink-0"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2.5}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-8 w-full sm:w-auto">
                  {/* Primary CTA */}
                  <div className="relative group w-full sm:w-auto">
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
                    <a
                      href={
                        installUrl ||
                        "https://chromewebstore.google.com/detail/aiworkspace-pro/mngeddjcngpcdakdhfcbaefeonmmeomg"
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative flex items-center justify-center gap-3 rounded-xl px-8 py-4 text-lg font-bold text-white transition-all hover:scale-[1.02] whitespace-nowrap w-full sm:w-auto"
                      style={{
                        background:
                          "linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)",
                      }}
                    >
                      <svg
                        className="h-6 w-6 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                      </svg>
                      Start free
                    </a>
                  </div>
                  <DemoHubButton />
                </div>
              </SlideUp>

              {/* Compact animated product story for phones & tablets */}
              <div className="mx-auto w-full max-w-[420px] xl:hidden">
                <HeroMotion compact />
              </div>

              {/* Secondary hero details */}
              <div className="w-full space-y-6">
                {/* Feature highlights */}
                <div className="text-sm text-slate-400 pt-2 leading-relaxed max-w-xl">
                  <span className="text-slate-300 font-medium">
                    All in one extension:{" "}
                  </span>
                  Nested folders, smart tags, full‑text search, powerful prompt
                  library, highlights, image gallery, bulk actions, prompt
                  optimizer, conversation outline, encrypted vaults, smart
                  thread trimming, plus exports to Markdown, PDF, JSON and TXT.
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 pt-3">
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400">Available for:</span>
                    {browserInstallButtons.map((btn) => (
                      <a
                        key={btn.name}
                        href={btn.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:scale-105"
                        title={`Install for ${btn.name}`}
                      >
                        <Image
                          src={btn.icon}
                          alt={btn.name}
                          width={16}
                          height={16}
                        />
                        <span className="text-xs text-slate-300">
                          {btn.name}
                        </span>
                      </a>
                    ))}
                  </div>
                  <div className="hidden sm:flex items-center gap-2 text-slate-500">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                    <span>100% local storage</span>
                  </div>
                </div>

                {/* Community links */}
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                  <span className="text-slate-400">Communities:</span>
                  <a
                    href="https://www.reddit.com/r/getAIWorkspace/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 hover:bg-orange-500/10 border border-white/10 hover:border-orange-500/40 transition-all hover:scale-105"
                    title="Join our Reddit community"
                  >
                    <svg
                      className="w-4 h-4 text-orange-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />
                    </svg>
                    <span className="text-xs text-slate-300">Reddit</span>
                  </a>
                  <a
                    href="https://discord.gg/adx5DTrQEp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 hover:bg-indigo-500/10 border border-white/10 hover:border-indigo-500/40 transition-all hover:scale-105"
                    title="Join our Discord community"
                  >
                    <svg
                      className="w-4 h-4 text-indigo-400"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z" />
                    </svg>
                    <span className="text-xs text-slate-300">Discord</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Animated product story: chaos → organize → reuse → export */}
            <div className="hidden xl:block xl:min-w-0 xl:flex-1 xl:sticky xl:top-28 xl:pt-10">
              <HeroMotion />
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <WhyChooseSection />

        <section
          id="features"
          className="border-t py-32 section relative overflow-hidden"
          style={{
            borderColor: "var(--color-border)",
            background: "var(--color-bg-secondary)",
          }}
        >
          {/* Background Glows */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
            <div
              className={`absolute top-[20%] left-[10%] w-[500px] h-[500px] rounded-full opacity-20 blur-[100px] animate-blob blob-gated ${isBlobSectionActive("features") ? "blob-active" : ""}`}
              style={{
                background:
                  "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
              }}
            />
            <div
              className={`absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full opacity-20 blur-[100px] animate-blob animation-delay-2000 blob-gated ${isBlobSectionActive("features") ? "blob-active" : ""}`}
              style={{
                background:
                  "radial-gradient(circle, var(--color-text-blue-accent) 0%, transparent 70%)",
              }}
            />
          </div>

          <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16 relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-6 mb-20">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-widest">
                <SparklesIcon className="w-3 h-3" />
                Feature Showcase
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold tracking-tight"
                style={{ color: "var(--color-text)" }}
              >
                Your Complete ChatGPT{" "}
                <span
                  style={{
                    background: "var(--premium-title-gradient)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Toolkit
                </span>
              </h2>
              <p
                className="text-xl leading-relaxed max-w-2xl mx-auto"
                style={{ color: "var(--color-text-secondary)" }}
              >
                The extension comes packed with{" "}
                <span className="text-cyan-400 font-medium">
                  folders, tags, and smart search
                </span>{" "}
                to keep conversations organized. Plus{" "}
                <span className="text-cyan-400 font-medium">
                  prompt management, highlights, and performance tools
                </span>{" "}
                to work faster.
              </p>
            </div>

            {/* Tabbed Feature Showcase */}
            <FeatureShowcase />

            {/* Trust Signals - Redesigned as a glass strip */}
            <div className="mt-20 p-1 rounded-2xl bg-gradient-to-r from-transparent via-white/10 to-transparent">
              <div className="bg-slate-900/80 backdrop-blur-md rounded-xl border border-white/5 p-8 grid md:grid-cols-3 gap-8 text-center">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-white">100%</div>
                  <div className="text-sm text-cyan-400 font-medium uppercase tracking-wider">
                    Secure & Private
                  </div>
                  <div className="text-xs text-slate-500">
                    Local storage only
                  </div>
                </div>
                <div className="space-y-2 border-l border-r border-white/5">
                  <div className="text-3xl font-bold text-white">4.9/5</div>
                  <div className="text-sm text-cyan-400 font-medium uppercase tracking-wider">
                    User Rating
                  </div>
                  <div className="text-xs text-slate-500">
                    Trusted by thousands
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-white">3+</div>
                  <div className="text-sm text-cyan-400 font-medium uppercase tracking-wider">
                    Supported AIs
                  </div>
                  <div className="text-xs text-slate-500">
                    For Prompt Library
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NEW: Tangent View Feature Highlight */}
        <section
          className="relative py-24 overflow-hidden border-t"
          style={{ borderColor: "var(--color-border)" }}
        >
          {/* Ambient node-graph background video */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <video
              src="/videos/tangent-nodes-bg.mp4"
              poster="/videos/tangent-nodes-bg-poster.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/55 to-slate-950/75" />
          </div>

          {/* Background Effects */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]"
              style={{
                background:
                  "radial-gradient(circle, #06b6d4 0%, transparent 70%)",
              }}
            />
            <div
              className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full opacity-15 blur-[100px]"
              style={{
                background:
                  "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left: Content */}
              <FadeIn className="space-y-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-widest">
                  <SparklesIcon className="w-3 h-3" />
                  New Feature
                </div>

                <h2
                  className="text-4xl md:text-5xl font-bold tracking-tight"
                  style={{ color: "var(--color-text)" }}
                >
                  Never Get Lost in{" "}
                  <span
                    style={{
                      background: "var(--premium-title-gradient)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Branched
                  </span>{" "}
                  Conversations
                </h2>

                <p className="text-xl text-slate-400 leading-relaxed">
                  Stop wrestling with unorganized tabs. Our new Tangent View
                  gives you an interactive visual graph of your branching
                  ChatGPT conversations, letting you navigate multiple threads
                  effortlessly.
                </p>

                {/* Feature Grid */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    {
                      icon: "🌳",
                      title: "Visual Conversation Tree",
                      desc: "See how ideas diverge at a glance",
                    },
                    {
                      icon: "🎯",
                      title: "Direct Jump",
                      desc: "Click nodes to open that exact branch",
                    },
                    {
                      icon: "🔍",
                      title: "Quick Peek",
                      desc: "Hover to see message summaries",
                    },
                    {
                      icon: "⌨️",
                      title: "Keyboard Quick Open",
                      desc: "Ctrl/Cmd + Shift + Y anytime",
                    },
                    {
                      icon: "清理",
                      title: "Branch Cleanup",
                      desc: "Prune irrelevant paths right inside the graph",
                    },
                    {
                      icon: "🔗",
                      title: "Path Tracking",
                      desc: "Always know how you reached this reply",
                    },
                  ].map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/40 border border-white/5 hover:border-cyan-500/20 transition-colors"
                    >
                      <span className="text-2xl">{feature.icon}</span>
                      <div>
                        <div className="font-semibold text-white text-sm">
                          {feature.title}
                        </div>
                        <div className="text-slate-500 text-xs">
                          {feature.desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Benefits */}
                <div className="flex flex-wrap gap-3 pt-4">
                  {[
                    "View complete structure",
                    "Integrated in ChatGPT",
                    "Saves you massive context-switching time",
                  ].map((benefit, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium"
                    >
                      ✓ {benefit}
                    </span>
                  ))}
                </div>

                {/* CTA Link */}
                <div className="pt-2">
                  <Link
                    href="/blog/tangent-view-chatgpt-branching-graph"
                    className="inline-flex items-center text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
                  >
                    Read the complete launch post
                    <svg
                      className="ml-2 w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </Link>
                </div>
              </FadeIn>

              {/* Right: Visual Demo (Video) */}
              <ScaleUp className="relative" delay={0.2}>
                <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-slate-900/50 backdrop-blur-xl aspect-video group">
                  {/* Browser Header */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-gradient-to-r from-slate-800 to-slate-900">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                      <span className="text-xs font-medium text-emerald-400">
                        PRO Feature
                      </span>
                    </div>
                  </div>

                  {/* Tangent View demo — click to enlarge */}
                  <div
                    className="relative w-full h-[calc(100%-48px)] cursor-zoom-in"
                    onClick={() => setTangentVideoOpen(true)}
                  >
                    <video
                      src="/videos/tangent-demo.mp4"
                      poster="/videos/tangent-demo-poster.jpg"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label="Tangent View demo"
                      className="absolute inset-0 h-full w-full object-cover pointer-events-none"
                    />
                    {/* Enlarge hint overlay */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors duration-300">
                      <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2 px-4 py-2 rounded-full bg-black/70 backdrop-blur-sm border border-white/15 text-white text-sm font-medium">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                          />
                        </svg>
                        Click to enlarge
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Keyboard Shortcut Hint */}
                <div className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl bg-slate-800 border border-white/10 shadow-xl">
                  <div className="flex items-center gap-2">
                    <kbd className="px-2 py-1 rounded bg-slate-900 border border-white/10 text-xs text-slate-300 font-mono">
                      ⌘/Ctrl
                    </kbd>
                    <span className="text-slate-500 text-xs">+</span>
                    <kbd className="px-2 py-1 rounded bg-slate-900 border border-white/10 text-xs text-slate-300 font-mono">
                      Shift
                    </kbd>
                    <span className="text-slate-500 text-xs">+</span>
                    <kbd className="px-2 py-1 rounded bg-slate-900 border border-white/10 text-xs text-slate-300 font-mono">
                      Y
                    </kbd>
                  </div>
                </div>
              </ScaleUp>
            </div>
          </div>

          {/* Tangent View demo lightbox */}
          {tangentVideoOpen && (
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-in fade-in duration-200 cursor-pointer"
              onClick={() => setTangentVideoOpen(false)}
            >
              <div
                className="relative w-full max-w-6xl aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/10 cursor-default"
                onClick={(e) => e.stopPropagation()}
              >
                <video
                  src="/videos/tangent-demo.mp4"
                  poster="/videos/tangent-demo-poster.jpg"
                  controls
                  autoPlay
                  loop
                  playsInline
                  aria-label="Tangent View demo"
                  className="absolute inset-0 h-full w-full object-contain bg-black"
                />
              </div>
              <button
                className="absolute top-6 right-6 p-2 rounded-full bg-black/50 text-white hover:bg-white/20 transition-colors cursor-pointer"
                onClick={() => setTangentVideoOpen(false)}
                aria-label="Close"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          )}
        </section>

        {/* Complete Feature Matrix Section */}
        <CompleteFeatureMatrix />

        <CompetitorComparison />

        {/* Product Showcase Carousel */}
        <section id="showcase" className="relative py-24 overflow-hidden">
          {/* Ambient background video */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <video
              src="/videos/contact-ambient-bg.mp4"
              poster="/videos/contact-ambient-bg-poster.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/55 to-slate-950/90" />
          </div>
          {/* Background decoration */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0 opacity-30"
          >
            <div
              className={`absolute left-[-15%] top-1/4 h-[400px] w-[500px] blur-3xl animate-blob blob-gated ${isBlobSectionActive("showcase") ? "blob-active" : ""}`}
              style={{
                background:
                  "radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, transparent 70%)",
              }}
            />
            <div
              className={`absolute right-[-15%] bottom-1/4 h-[400px] w-[500px] blur-3xl animate-blob animation-delay-2000 blob-gated ${isBlobSectionActive("showcase") ? "blob-active" : ""}`}
              style={{
                background:
                  "radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, transparent 70%)",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p
                className="text-sm font-semibold uppercase tracking-[0.3em] mb-4"
                style={{ color: "var(--color-accent)" }}
              >
                See It In Action
              </p>
              <h2
                className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
                style={{
                  background: "var(--premium-title-gradient)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                ChatGPT Organization in Action - Supercharge Your AI Workflow
              </h2>
              <p
                className="text-lg leading-relaxed"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Explore our intuitive interface designed to supercharge your
                workflow across ChatGPT, Claude, and Grok
              </p>
            </div>

            {/* Carousel Container */}
            <FadeIn className="relative">
              {/* Main carousel viewport */}
              <div
                className="relative overflow-hidden rounded-3xl"
                style={{
                  border: "1px solid rgba(6, 182, 212, 0.2)",
                  boxShadow: "0 25px 50px rgba(6, 182, 212, 0.15)",
                }}
                onMouseEnter={() => setIsCarouselHovered(true)}
                onMouseLeave={() => setIsCarouselHovered(false)}
              >
                <BorderBeam
                  size={350}
                  duration={14}
                  colorFrom="#06b6d4"
                  colorTo="#3b82f6"
                />
                <div
                  className="carousel-track flex transition-transform duration-700 ease-in-out"
                  style={{
                    transform: `translateX(-${currentCarouselSlide * 100}%)`,
                  }}
                >
                  {carouselSlides.map((slide, slideIndex) => (
                    <div className="carousel-slide min-w-full" key={slide.src}>
                      {isSlideWithinRenderWindow(slideIndex) ? (
                        <Image
                          src={slide.src}
                          alt={slide.alt}
                          width={1600}
                          height={900}
                          className="w-full h-auto"
                          priority={slideIndex === 0}
                          loading={slideIndex === 0 ? "eager" : "lazy"}
                          quality={72}
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1200px"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="w-full aspect-[16/9] bg-slate-900/40"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Arrows */}
              <button
                type="button"
                className="carousel-btn carousel-btn-prev absolute left-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 hover:scale-110"
                style={{
                  background: "rgba(6, 182, 212, 0.2)",
                  border: "1px solid rgba(6, 182, 212, 0.3)",
                }}
                aria-label="Previous slide"
                onClick={() => goToCarouselSlide(currentCarouselSlide - 1)}
                onMouseEnter={() => setIsCarouselHovered(true)}
                onMouseLeave={() => setIsCarouselHovered(false)}
              >
                <svg
                  className="h-6 w-6"
                  style={{ color: "var(--color-text)" }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                type="button"
                className="carousel-btn carousel-btn-next absolute right-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 hover:scale-110"
                style={{
                  background: "rgba(6, 182, 212, 0.2)",
                  border: "1px solid rgba(6, 182, 212, 0.3)",
                }}
                aria-label="Next slide"
                onClick={() => goToCarouselSlide(currentCarouselSlide + 1)}
                onMouseEnter={() => setIsCarouselHovered(true)}
                onMouseLeave={() => setIsCarouselHovered(false)}
              >
                <svg
                  className="h-6 w-6"
                  style={{ color: "var(--color-text)" }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              {/* Dots Navigation */}
              <div
                className="flex justify-center gap-3 mt-8"
                onMouseEnter={() => setIsCarouselHovered(true)}
                onMouseLeave={() => setIsCarouselHovered(false)}
              >
                {carouselSlides.map((_, slideIndex) => (
                  <button
                    key={slideIndex}
                    type="button"
                    className="carousel-dot h-3 rounded-full transition-all duration-300"
                    style={{
                      background:
                        slideIndex === currentCarouselSlide
                          ? "var(--color-accent)"
                          : "rgba(6, 182, 212, 0.3)",
                      width:
                        slideIndex === currentCarouselSlide
                          ? "2rem"
                          : "0.75rem",
                    }}
                    aria-label={`Go to slide ${slideIndex + 1}`}
                    data-slide={String(slideIndex)}
                    onClick={() => goToCarouselSlide(slideIndex)}
                  />
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Testimonials Section */}
        <section
          id="testimonials"
          className="relative border-t py-32 section"
          style={{
            borderColor: "var(--color-border)",
            background: "var(--color-bg-secondary)",
          }}
        >
          {/* Background Glows */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div
              className={`absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full opacity-10 blur-[100px] animate-blob blob-gated ${isBlobSectionActive("testimonials") ? "blob-active" : ""}`}
              style={{
                background:
                  "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
              }}
            />
            <div
              className={`absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-10 blur-[100px] animate-blob animation-delay-2000 blob-gated ${isBlobSectionActive("testimonials") ? "blob-active" : ""}`}
              style={{
                background:
                  "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6">
                <SparklesIcon className="w-3 h-3" />
                Chrome Web Store Reviews
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
                style={{ color: "var(--color-text)" }}
              >
                What Users Say on the{" "}
                <span
                  style={{
                    background: "var(--premium-title-gradient)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Chrome Web Store
                </span>
              </h2>
              <p className="text-xl leading-relaxed text-slate-400">
                Real reviews from verified users on the Chrome Web Store. Join
                900+ professionals and power users who trust AI Workspace to
                organize their ChatGPT conversations and boost productivity.
              </p>
              <a
                href={CWS_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 hover:bg-yellow-500/20 transition-colors text-sm"
              >
                <div className="flex text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${
                        i < 4 ? "fill-current" : "fill-current opacity-60"
                      }`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="font-semibold text-yellow-200">4.5 / 5</span>
                <span className="text-slate-400">
                  &middot; 34 ratings on the Chrome Web Store
                </span>
                <svg
                  className="w-4 h-4 text-slate-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            </div>

            <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <StaggerItem
                  key={index}
                  className="group relative rounded-2xl bg-slate-900 p-[1px] overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20"
                >
                  {/* Rotating Border Effect */}
                  <div className="absolute inset-[-100%] animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#00000000_50%,#06b6d4_100%)] opacity-30 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Card Content */}
                  <div className="relative h-full rounded-2xl bg-slate-900/90 backdrop-blur-xl p-8 border border-white/5 group-hover:border-transparent transition-colors">
                    <div className="relative z-10 space-y-6 h-full flex flex-col">
                      <div className="flex items-center justify-between">
                        <div className="flex gap-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <svg
                              key={i}
                              className="h-4 w-4 text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.3)]"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <div className="text-xs text-slate-500 font-mono">
                          {testimonial.date}
                        </div>
                      </div>

                      <p className="text-slate-300 leading-relaxed flex-1">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>

                      <div className="flex items-center gap-4 pt-4 border-t border-white/5 mt-auto">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-cyan-500/20">
                          {testimonial.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-semibold text-white flex items-center gap-2">
                            {testimonial.name}
                            {testimonial.verified && (
                              <svg
                                className="h-3 w-3 text-cyan-400"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            )}
                          </div>
                          {testimonial.role && (
                            <div className="text-xs text-slate-500">
                              {testimonial.role}
                            </div>
                          )}
                          <a
                            href={CWS_REVIEWS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-cyan-500 hover:text-cyan-400 transition-colors mt-0.5 inline-flex items-center gap-1"
                          >
                            Verified Chrome Web Store review
                            <svg
                              className="w-3 h-3"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                              />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Coming Soon Section */}
        <section
          id="roadmap"
          className="relative border-t py-32 section"
          style={{
            borderColor: "var(--color-border)",
            background: "var(--color-bg-primary)",
          }}
        >
          <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6">
                <SparkIcon className="w-3 h-3" />
                Roadmap
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
                style={{ color: "var(--color-text)" }}
              >
                Upcoming ChatGPT Extension Features
              </h2>
              <p className="text-xl leading-relaxed text-slate-400">
                We&apos;re constantly evolving AI Workspace with powerful new
                productivity capabilities for ChatGPT power users.
              </p>
            </div>

            <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
              {[
                {
                  title: "Prompt Chaining",
                  desc: "Link multiple prompts together for complex automated workflows",
                },
                {
                  title: "Advanced Analytics",
                  desc: "Deep insights into your ChatGPT usage patterns and productivity metrics",
                },
                {
                  title: "Extended LLM Support",
                  desc: "Native integrations for Gemini, Perplexity, Llama, and more",
                },
                {
                  title: "Multi-Language",
                  desc: "Interface localization for Spanish, French, German, Japanese",
                },
                {
                  title: "Workflow Automation",
                  desc: "Trigger actions based on events: auto-categorize, smart-archive",
                },
                {
                  title: "Team Collaboration",
                  desc: "Share prompt libraries and vault templates with your team",
                },
                {
                  title: "Voice Processing",
                  desc: "Transcribe voice notes, organize audio conversations",
                },
                {
                  title: "Custom API",
                  desc: "Connect your own AI models and third-party tools via REST API",
                },
              ].map((item, i) => (
                <StaggerItem
                  key={i}
                  className="group p-6 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-sm hover:bg-slate-800/60 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/30"
                >
                  <div className="h-10 w-10 rounded-lg bg-slate-800 flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 transition-colors">
                    <SparkIcon className="h-5 w-5 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <div className="flex justify-center">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-slate-900/50 border border-white/10 backdrop-blur-md">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-medium text-slate-300">
                  Active Development
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section - Middle */}

        {/* CTA Section - Middle */}
        <section className="py-32 section relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 to-slate-900" />

          <ScaleUp className="relative z-10 mx-auto max-w-4xl px-6 text-center">
            <h2
              className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
              style={{
                background: "var(--premium-title-gradient)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Ready to boost your productivity?
            </h2>
            <p className="text-xl mb-10 text-slate-400">
              Join thousands of users organizing their ChatGPT workflows with AI
              Workspace.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={
                  installUrl ||
                  "https://chromewebstore.google.com/detail/aiworkspace-pro/mngeddjcngpcdakdhfcbaefeonmmeomg"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex items-center justify-center gap-3 rounded-xl px-8 py-4 text-lg font-bold text-white transition-all hover:scale-[1.02] shadow-lg shadow-cyan-500/25"
                style={{
                  background:
                    "linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)",
                }}
              >
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                </svg>
                Start free
              </a>
            </div>

            <p className="mt-6 text-sm text-slate-500">
              Free forever • No credit card required • Install in seconds
            </p>
          </ScaleUp>
        </section>

        <section
          id="faq"
          className="border-t py-32 section relative"
          style={{
            borderColor: "var(--color-border)",
            background: "var(--color-bg-secondary)",
          }}
        >
          <div className="mx-auto max-w-4xl px-6 md:px-10 lg:px-16">
            <div className="text-center space-y-4 mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                FAQ
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold tracking-tight"
                style={{ color: "var(--color-text)" }}
              >
                ChatGPT Extension FAQ - Common Questions
              </h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                Everything you need to know about installing and using AI
                Workspace for ChatGPT
              </p>
            </div>

            <StaggerContainer className="space-y-4">
              {[
                {
                  q: "Can I use AI Workspace extension for free?",
                  a: "Yes! The core features are free forever. You get up to 3 custom workspaces, basic prompt management (up to 5 saved prompts), and local history without paying a dime.",
                },
                {
                  q: "What is the Smart Conversation Outline feature?",
                  a: "Smart Conversation Outline is a floating sidebar that shows every message in your AI conversation, letting you jump to any point with one click. It includes a visual progress bar, smart filtering (show only your questions or AI responses), instant search, and keyboard shortcuts (Cmd/Ctrl + .) for power users. It works across ChatGPT, Claude, Grok, and Gemini.",
                },
                {
                  q: "What's the difference between Free and Pro?",
                  a: "Free includes up to 3 workspaces, limited prompts and notes, message notes & bookmarks, unlimited heuristic follow-up suggestions plus 5 Smart (AI-powered) follow-ups every week, and no encryption. Pro ($4.92/month billed annually ($59/year) or $6.99/month billed monthly) offers unlimited prompts, vaults, and notes, unlimited Smart (AI) follow-up suggestions, encrypted storage, full Image Gallery, Smart Conversation Outline, unlimited folders & categories, pinned messages, and multi-platform support.",
                },
                {
                  q: "Can I install the extension on Microsoft Edge or Firefox?",
                  a: "Yes! AI Workspace is available on the Chrome Web Store, Microsoft Edge Add-ons, and Firefox Add-ons. It also works on Chromium-based browsers like Brave, Arc, and Opera.",
                },
                {
                  q: "Is my data stored securely?",
                  a: "Yes. All prompts, notes, and chats are saved locally in vaults. Private vaults are protected with AES-256 encryption. Nothing is sent to external servers unless you manually export.",
                },
                {
                  q: "Are my chats saved anywhere other than my personal device?",
                  a: "No. Unlike some other extensions (e.g., Superpower ChatGPT) that may sync your data to their servers, AI Workspace keeps 100% of your data locally on your device. We have zero access to your chats.",
                },
                {
                  q: "How can I request a feature or report a bug?",
                  a: (
                    <>
                      We love feedback! You can join our{" "}
                      <a
                        href="https://discord.gg/adx5DTrQEp"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-400 hover:text-cyan-300 underline"
                      >
                        Discord community
                      </a>{" "}
                      to chat directly with the developers, or send us an email
                      at{" "}
                      <a
                        href="mailto:support@getaiworkspace.com"
                        className="text-cyan-400 hover:text-cyan-300 underline"
                      >
                        support@getaiworkspace.com
                      </a>
                      .
                    </>
                  ),
                },
                {
                  q: "Can I cancel anytime?",
                  a: "Yes, you can cancel your Pro subscription at any time via the Stripe customer portal. You'll keep your Pro features until the end of your billing period.",
                },
              ].map((item, i) => (
                <StaggerItem
                  key={i}
                  className="group rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-sm open:bg-slate-800/60 transition-all duration-300 hover:border-cyan-500/30 hover:shadow-[0_0_20px_-5px_rgba(6,182,212,0.15)]"
                >
                  <details className="group">
                    <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                      <span className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                        {item.q}
                      </span>
                      <span className="ml-4 flex-shrink-0 text-slate-500 group-open:rotate-180 transition-transform duration-300 group-open:text-cyan-400">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </span>
                    </summary>
                    <div className="px-6 pb-6 text-slate-400 leading-relaxed border-t border-white/5 pt-4">
                      {item.a}
                    </div>
                  </details>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
        <section
          id="pricing"
          className="border-t py-32 section relative overflow-hidden"
          style={{
            borderColor: "var(--color-border)",
            background: "var(--color-bg-primary)",
          }}
        >
          {/* Background Glows */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className={`absolute top-[40%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-10 blur-[120px] animate-blob-slow blob-gated ${isBlobSectionActive("pricing") ? "blob-active" : ""}`}
              style={{
                background:
                  "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
              }}
            />
          </div>

          <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-6">
                <SparkIcon className="w-3 h-3" />
                Simple Pricing
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
                style={{ color: "var(--color-text)" }}
              >
                ChatGPT Extension Pricing - Start Free.{" "}
                <span
                  style={{
                    background: "var(--premium-title-gradient)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Go PRO when ready.
                </span>
              </h2>
              <p className="text-xl leading-relaxed text-slate-400">
                Transparent pricing for everyone. No hidden fees.
              </p>
            </div>

            <StaggerContainer className="grid gap-8 lg:grid-cols-3 max-w-6xl mx-auto items-stretch">
              {/* Free plan */}
              <StaggerItem className="relative p-8 rounded-3xl border border-white/5 bg-slate-900/40 backdrop-blur-sm hover:bg-slate-800/40 transition-all duration-300 flex flex-col h-full">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Free</h3>
                  <p className="text-slate-400 text-sm">
                    Essential tools for individuals.
                  </p>
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">$0</span>
                    <span className="text-slate-500">/month</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8 flex-1">
                  {[
                    "Limited prompts & folders",
                    "Up to 3 Custom Workspaces",
                    "Message notes & bookmarks (limited)",
                    "Heuristic + 5 Smart AI follow-ups/week",
                    "Highlight text in chats",
                    "Trim long chat threads",
                    "Export chats (PDF, Text, Markdown, JSON)",
                    "Prompt Chains & Favorite Prompts",
                    "Word & Character Counter",
                    "Limited conversation themes",
                    "Community GPT Store",
                    "Local history log",
                  ].map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-slate-300 text-sm"
                    >
                      <div className="h-5 w-5 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                        <CheckIcon className="h-3 w-3 text-slate-400" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={
                    installUrl ||
                    "https://chromewebstore.google.com/detail/aiworkspace-pro/mngeddjcngpcdakdhfcbaefeonmmeomg"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-4 rounded-xl border border-white/10 bg-white/5 text-center font-semibold text-white hover:bg-white/10 transition-colors mt-auto"
                >
                  Install Free
                </a>
                <p className="mt-3 text-center text-xs text-slate-500">
                  No credit card required
                </p>
              </StaggerItem>

              {/* PRO plan */}
              <StaggerItem className="relative p-8 rounded-3xl border border-cyan-500/50 bg-slate-900/80 backdrop-blur-md shadow-[0_0_40px_-10px_rgba(6,182,212,0.3)] flex flex-col h-full hover:shadow-[0_0_60px_-10px_rgba(6,182,212,0.4)] transition-all duration-500">
                <BorderBeam
                  size={300}
                  duration={10}
                  colorFrom="#06b6d4"
                  colorTo="#3b82f6"
                />
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-xs font-bold text-white uppercase tracking-wider shadow-lg shadow-cyan-500/40">
                  Most Popular
                </div>

                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">PRO</h3>
                  <p className="text-cyan-200/70 text-sm">
                    Power tools for serious users.
                  </p>
                  <div className="mt-6 space-y-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-slate-500 line-through">
                        $6.99
                      </span>
                      <span className="text-4xl font-bold text-white">
                        $4.92
                      </span>
                      <span className="text-slate-500">/month</span>
                    </div>
                    <p className="text-xs text-cyan-400">billed annually ($59/year)</p>
                    <p className="text-sm text-slate-400 mt-2">
                      or $6.99/month (billed monthly)
                    </p>
                  </div>
                </div>

                <ul className="space-y-4 mb-8 flex-1">
                  {[
                    "Unlimited prompts, notes & vaults",
                    "Unlimited folders & prompt categories",
                    {
                      text: "Prompt Optimizer — rewrite weak prompts into sharp ones",
                      badge: "HOT",
                    },
                    {
                      text: "Smart Conversation Outline - Jump to any message instantly",
                      badge: "NEW",
                    },
                    {
                      text: "Auto-organize Custom GPT conversations into workspace folders",
                      badge: "NEW",
                    },
                    {
                      text: "Unlimited AI Follow-up Suggestions — context-aware next prompts",
                      badge: "NEW",
                    },
                    {
                      text: "Message Notes & Bookmarks — save & jump back to any message",
                      badge: "NEW",
                    },
                    "Image Gallery - Search, View & Download All Images",
                    "Pinned Messages & Advanced Notes",
                    "Reference Chats - Link conversations with one click",
                    "AES-256 Encryption + Autolock",
                    "Variable injection in prompts",
                    "Quick access menus",
                    "Search inside chats & prompts",
                    { text: "Advanced Thread Trimming", badge: "HOT" },
                    "Audio Notifications",
                    "Prompt History & Chaining",
                    "Priority Support",
                    "Early Access to new features",
                    "Custom Themes & Colors",
                    "And many more...",
                  ].map((feature, i) => {
                    const isObject =
                      typeof feature === "object" && feature !== null;
                    const featureText = isObject ? feature.text : feature;
                    const badge = isObject ? feature.badge : null;

                    return (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-white text-sm"
                      >
                        <div className="h-5 w-5 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                          <CheckIcon className="h-3 w-3 text-cyan-400" />
                        </div>
                        <span className="flex items-center gap-2">
                          {featureText}
                          {badge === "NEW" && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 text-emerald-400 border border-emerald-500/30">
                              {badge}
                            </span>
                          )}
                          {badge === "HOT" && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-orange-500/20 to-red-500/20 text-orange-400 border border-orange-500/30">
                              🔥 {badge}
                            </span>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                {/* PRO is bought inside the extension: the checkout is tied to
                    the buyer's ChatGPT account, so it has to start there. */}
                <a
                  href={
                    installUrl ||
                    "https://chromewebstore.google.com/detail/aiworkspace-pro/mngeddjcngpcdakdhfcbaefeonmmeomg"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-center font-bold text-white hover:shadow-lg hover:shadow-cyan-500/25 transition-all hover:scale-[1.02] mt-auto"
                >
                  Install Free, Then Upgrade
                </a>
                <p className="mt-3 text-center text-xs text-slate-500">
                  Upgrade inside the extension on chatgpt.com
                </p>
                <p className="mt-1 text-center text-xs text-slate-500">
                  <a
                    href="#how-upgrading-works"
                    className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2"
                  >
                    How upgrading works
                  </a>
                </p>
              </StaggerItem>

              {/* LIFETIME plan */}
              <StaggerItem className="relative p-8 rounded-3xl border border-fuchsia-500/40 bg-slate-900/80 backdrop-blur-md shadow-[0_0_40px_-10px_rgba(217,70,239,0.3)] flex flex-col h-full hover:shadow-[0_0_60px_-10px_rgba(217,70,239,0.45)] transition-all duration-500">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-600 text-xs font-bold text-white uppercase tracking-wider shadow-lg shadow-fuchsia-500/40 whitespace-nowrap">
                  Best Value
                </div>

                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Lifetime</h3>
                  <p className="text-fuchsia-200/70 text-sm">
                    Pay once. Yours forever.
                  </p>
                  <div className="mt-6 space-y-2">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-2xl font-bold text-slate-500 line-through">
                        $299
                      </span>
                      <span className="text-4xl font-bold text-white">$99</span>
                      <span className="text-slate-500">once</span>
                      <span className="ml-1 inline-flex items-center px-2 py-0.5 rounded-full bg-fuchsia-500/20 border border-fuchsia-500/40 text-fuchsia-300 text-xs font-bold">
                        Save 67%
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-fuchsia-300">
                      🔥 Limited-time launch deal — $200 off the regular $299
                    </p>
                    <p className="text-xs text-slate-500">
                      One-time payment · no subscription, ever
                    </p>
                  </div>
                </div>

                <ul className="space-y-4 mb-8 flex-1">
                  {[
                    "Everything in PRO",
                    "One payment, lifetime access",
                    "All future features included",
                    "No renewals, no expiry",
                    "Priority support",
                  ].map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-white text-sm"
                    >
                      <div className="h-5 w-5 rounded-full bg-fuchsia-500/20 flex items-center justify-center flex-shrink-0">
                        <CheckIcon className="h-3 w-3 text-fuchsia-400" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Direct Stripe Payment Link: the backend links the purchase
                    to the account with the same email (or pre-creates it). */}
                <a
                  href="https://buy.stripe.com/fZu14ocTh6Pt13v7zAew800"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-4 rounded-xl bg-gradient-to-r from-fuchsia-500 to-purple-600 text-center font-bold text-white hover:shadow-lg hover:shadow-fuchsia-500/25 transition-all hover:scale-[1.02] mt-auto"
                >
                  Buy Lifetime on Stripe
                </a>
                <p className="mt-3 text-center text-xs text-slate-500">
                  Pay right here, no install needed first
                </p>
                <p className="mt-1 text-center text-xs text-slate-500">
                  Use the email you&apos;ll sign in to the extension with.
                </p>
                <p className="mt-1 text-center text-xs text-slate-500">
                  14-day money-back guarantee
                </p>
              </StaggerItem>
            </StaggerContainer>

            {/* How upgrading works: answers "where do I actually pay?" */}
            <div
              id="how-upgrading-works"
              className="mt-16 max-w-6xl mx-auto scroll-mt-28"
            >
              <h3 className="text-center text-2xl font-bold text-white mb-2">
                How upgrading works
              </h3>
              <p className="text-center text-sm text-slate-400 mb-8">
                The extension itself is a free install. Here is where you pay
                for PRO or Lifetime.
              </p>
              <div className="grid gap-6 md:grid-cols-2">
                {[
                  {
                    title: "PRO (monthly or annual)",
                    accent: "cyan",
                    steps: [
                      "Install AI Workspace for free and open chatgpt.com.",
                      "Open the AI Workspace menu and click Upgrade (the crown icon).",
                      "Pick monthly ($6.99/mo) or annual ($59/yr) and pay on Stripe's secure checkout. PRO unlocks on the ChatGPT account you're signed in with.",
                    ],
                  },
                  {
                    title: "Lifetime ($99 once)",
                    accent: "fuchsia",
                    steps: [
                      "Click “Buy Lifetime on Stripe” above and pay once with your email.",
                      "Install AI Workspace and open chatgpt.com.",
                      "Sign in to the extension with that same email. Lifetime is already on your account.",
                    ],
                  },
                ].map((plan) => (
                  <div
                    key={plan.title}
                    className={`p-6 rounded-2xl border bg-slate-900/50 backdrop-blur-sm ${
                      plan.accent === "cyan"
                        ? "border-cyan-500/30"
                        : "border-fuchsia-500/30"
                    }`}
                  >
                    <h4
                      className={`text-sm font-bold uppercase tracking-wider mb-4 ${
                        plan.accent === "cyan"
                          ? "text-cyan-400"
                          : "text-fuchsia-300"
                      }`}
                    >
                      {plan.title}
                    </h4>
                    <ol className="space-y-3">
                      {plan.steps.map((step, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-slate-300"
                        >
                          <span
                            className={`mt-0.5 h-6 w-6 flex-shrink-0 rounded-full flex items-center justify-center text-xs font-bold ${
                              plan.accent === "cyan"
                                ? "bg-cyan-500/20 text-cyan-300"
                                : "bg-fuchsia-500/20 text-fuchsia-300"
                            }`}
                          >
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 text-center">
              <p className="text-sm text-slate-500">
                Secure payment via Stripe. Monthly and annual plans can be
                cancelled anytime.
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA Section - Before Footer */}
        <section
          className="relative border-t py-32 overflow-hidden"
          style={{
            borderColor: "rgba(139, 92, 246, 0.1)",
            background:
              "linear-gradient(to bottom, rgba(15, 23, 42, 1), rgba(15, 23, 42, 0.8))",
          }}
        >
          {/* Ambient Background Video */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <video
              src="/videos/cta-organize-bg.mp4"
              poster="/videos/cta-organize-bg-poster.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/45 to-slate-950/85" />
          </div>

          {/* Purple/Pink Background Glows */}
          <div className="absolute inset-0 z-[1] pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-fuchsia-500/10 rounded-full blur-[120px]" />
            <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-pink-500/10 rounded-full blur-[100px]" />
          </div>

          <ScaleUp className="relative z-10 mx-auto max-w-4xl px-6 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-fuchsia-400 animate-pulse" />
              <span className="text-sm font-medium text-fuchsia-300">
                Ready to get started?
              </span>
            </div>

            <h2
              className="text-5xl md:text-6xl font-bold mb-8 tracking-tight"
              style={{
                background:
                  "linear-gradient(135deg, #e879f9 0%, #d946ef 50%, #a855f7 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "0 0 40px rgba(217, 70, 239, 0.3)",
              }}
            >
              Start organizing your AI workflow today
            </h2>

            <p className="text-xl md:text-2xl mb-12 text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Free forever. No credit card required. <br />
              <span className="text-fuchsia-200/80">Install in seconds.</span>
            </p>

            <div className="flex flex-col items-center gap-8">
              <a
                href={
                  installUrl ||
                  "https://chromewebstore.google.com/detail/aiworkspace-pro/mngeddjcngpcdakdhfcbaefeonmmeomg"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 rounded-2xl px-10 py-5 text-lg font-bold text-white transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(217,70,239,0.5)]"
                style={{
                  background:
                    "linear-gradient(135deg, #d946ef 0%, #8b5cf6 100%)",
                }}
              >
                <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
                Install AI Workspace Free
              </a>

              <div className="flex flex-wrap items-center justify-center gap-6 opacity-60 hover:opacity-100 transition-opacity duration-300">
                {browserInstallButtons.map((browser) => (
                  <a
                    key={browser.name}
                    href={browser.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-fuchsia-300 transition-colors"
                  >
                    <Image
                      src={browser.icon}
                      alt={`${browser.name} icon`}
                      width={20}
                      height={20}
                      className="opacity-80"
                    />
                    {browser.name}
                  </a>
                ))}
              </div>
            </div>
          </ScaleUp>
        </section>

        {/* Community Section - Reddit */}
        <section
          id="community"
          className="relative border-t py-32 overflow-hidden"
          style={{
            borderColor: "var(--color-border)",
            background: "var(--color-bg-secondary)",
          }}
        >
          {/* Reddit-orange background glows */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full opacity-10 blur-[120px] bg-orange-500" />
            <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-10 blur-[100px] bg-red-500" />
          </div>

          <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-10 lg:px-16">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs font-bold uppercase tracking-widest mb-6">
                <RedditIcon className="w-3.5 h-3.5" />
                Community
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
                style={{ color: "var(--color-text)" }}
              >
                Join the AI Workspace{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #ff8a3d 0%, #ff4500 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  community on Reddit
                </span>
              </h2>
              <p className="text-xl leading-relaxed text-slate-400">
                Get feature announcements first, early access to betas, tips for
                ChatGPT, Claude, Gemini &amp; Grok — and help shape the roadmap
                with your feedback.
              </p>
            </div>

            {/* Community card */}
            <FadeIn className="relative max-w-3xl mx-auto">
              <div className="rounded-3xl border border-orange-500/20 bg-slate-900/60 backdrop-blur-md p-8 md:p-10 shadow-[0_0_40px_-12px_rgba(255,69,0,0.25)]">
                <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
                  {/* Reddit avatar */}
                  <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg shadow-orange-500/30 mx-auto md:mx-0">
                    <RedditIcon className="h-9 w-9 text-white" />
                  </div>

                  <div className="flex-1 text-center md:text-left">
                    <div className="text-2xl font-bold text-white">
                      r/getAIWorkspace
                    </div>
                    <div className="text-sm text-slate-400 mb-4">
                      The official AI Workspace community
                    </div>
                    <ul className="grid sm:grid-cols-2 gap-3 text-left">
                      {[
                        "Feature announcements & changelogs",
                        "Early access to betas",
                        "Workflow tips & tricks",
                        "Request features & report bugs",
                      ].map((item, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2.5 text-sm text-slate-300"
                        >
                          <CheckIcon className="h-4 w-4 text-orange-400 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 border-t border-white/5 pt-8">
                  <a
                    href="https://www.reddit.com/r/getAIWorkspace/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-xl px-8 py-4 text-lg font-bold text-white transition-all hover:scale-[1.02] shadow-lg shadow-orange-500/25"
                    style={{
                      background:
                        "linear-gradient(135deg, #ff5722 0%, #ff4500 100%)",
                    }}
                  >
                    <RedditIcon className="h-6 w-6" />
                    Join r/getAIWorkspace
                  </a>
                  <p className="text-sm text-slate-500 text-center sm:text-left">
                    Free to join · New posts every week
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="relative overflow-hidden py-32 border-t"
          style={{ borderColor: "var(--color-border)" }}
        >
          {/* Ambient background video */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <video
              src="/videos/contact-ambient-bg.mp4"
              poster="/videos/contact-ambient-bg-poster.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/45 to-slate-950/85" />
          </div>

          <FadeIn className="relative z-10 mx-auto max-w-4xl px-6 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-8">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              Get in Touch
            </div>

            <h2
              className="text-3xl font-bold sm:text-5xl mb-6"
              style={{ color: "var(--color-text)" }}
            >
              Questions or{" "}
              <span
                style={{
                  background: "var(--premium-title-gradient)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Suggestions?
              </span>
            </h2>

            <p className="text-xl leading-relaxed text-slate-400 mb-12 max-w-2xl mx-auto">
              We&apos;d love to hear from you! Share your feedback, report
              issues, or suggest new features to help us improve.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
              <a
                href="mailto:support@getaiworkspace.com"
                className="group relative inline-flex items-center gap-3 rounded-full px-8 py-4 text-lg font-bold text-white transition-all hover:scale-105"
                style={{
                  background: "var(--premium-primary-gradient)",
                  boxShadow: "0 10px 30px -10px rgba(6, 182, 212, 0.5)",
                }}
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Contact Support
              </a>

              <a
                href="https://discord.gg/adx5DTrQEp"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 rounded-full px-8 py-4 text-lg font-bold text-white transition-all hover:scale-105 border border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z" />
                </svg>
                Join Discord
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Feature Requests",
                  icon: <SparkIcon className="w-5 h-5" />,
                },
                {
                  title: "Bug Reports",
                  icon: <ShieldIcon className="w-5 h-5" />,
                },
                {
                  title: "General Feedback",
                  icon: <CheckIcon className="w-5 h-5" />,
                },
              ].map((item, i) => (
                <a
                  key={i}
                  href="mailto:support@getaiworkspace.com"
                  className="group flex items-center justify-center gap-3 p-4 rounded-xl border border-white/5 bg-slate-900/40 hover:bg-slate-800/60 hover:border-cyan-500/30 transition-all duration-300"
                >
                  <div className="text-slate-400 group-hover:text-cyan-400 transition-colors">
                    {item.icon}
                  </div>
                  <span className="font-medium text-slate-300 group-hover:text-white transition-colors">
                    {item.title}
                  </span>
                </a>
              ))}
            </div>
          </FadeIn>
        </section>

        <Footer />
      </main>
    </div>
  );
}

function ScriptHandler() {
  useEffect(() => {
    const track = document.querySelector(
      ".carousel-track",
    ) as HTMLElement | null;

    const handleCarouselImageClick = (event: Event) => {
      const target = event.target as HTMLElement;
      const imageElement = target.closest("img") as HTMLImageElement | null;
      if (!track || !imageElement || !track.contains(imageElement)) {
        return;
      }

      event.stopPropagation();
      imageElement.style.cursor = "zoom-in";

      // Create modal overlay
      const modal = document.createElement("div");
      modal.className = "image-zoom-modal";
      modal.style.cssText = `
              position: fixed;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: rgba(0, 0, 0, 0.95);
              display: flex;
              align-items: center;
              justify-content: center;
              z-index: 9999;
              cursor: zoom-out;
              animation: fadeIn 0.2s ease-in-out;
              padding: 2rem;
            `;

      // Create close button
      const closeBtn = document.createElement("button");
      closeBtn.innerHTML = "✕";
      closeBtn.style.cssText = `
              position: absolute;
              top: 1.5rem;
              right: 1.5rem;
              background: rgba(6, 182, 212, 0.2);
              border: 1px solid rgba(6, 182, 212, 0.3);
              color: white;
              width: 3rem;
              height: 3rem;
              border-radius: 50%;
              font-size: 1.5rem;
              cursor: pointer;
              backdrop-filter: blur(10px);
              transition: all 0.3s;
              z-index: 10000;
            `;
      closeBtn.addEventListener("mouseenter", () => {
        closeBtn.style.transform = "scale(1.1)";
        closeBtn.style.background = "rgba(6, 182, 212, 0.3)";
      });
      closeBtn.addEventListener("mouseleave", () => {
        closeBtn.style.transform = "scale(1)";
        closeBtn.style.background = "rgba(6, 182, 212, 0.2)";
      });

      // Clone image
      const zoomedImg = imageElement.cloneNode(true) as HTMLImageElement;
      zoomedImg.style.cssText = `
              max-width: 95%;
              max-height: 95%;
              object-fit: contain;
              border-radius: 1rem;
              box-shadow: 0 25px 50px rgba(6, 182, 212, 0.3);
              animation: zoomIn 0.3s ease-out;
            `;

      // Add CSS animations
      const style = document.createElement("style");
      style.textContent = `
              @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
              }
              @keyframes zoomIn {
                from { 
                  transform: scale(0.9);
                  opacity: 0;
                }
                to { 
                  transform: scale(1);
                  opacity: 1;
                }
              }
            `;
      document.head.appendChild(style);

      let escHandler: ((keyboardEvent: KeyboardEvent) => void) | null = null;

      // Close modal function
      const closeModal = () => {
        if (escHandler) {
          document.removeEventListener("keydown", escHandler);
          escHandler = null;
        }
        modal.style.animation = "fadeIn 0.2s ease-in-out reverse";
        setTimeout(() => {
          document.body.removeChild(modal);
          document.head.removeChild(style);
        }, 200);
      };

      closeBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        closeModal();
      });

      modal.addEventListener("click", closeModal);

      // ESC key to close
      escHandler = (keyboardEvent: KeyboardEvent) => {
        if (keyboardEvent.key === "Escape") {
          closeModal();
        }
      };
      document.addEventListener("keydown", escHandler);

      modal.appendChild(closeBtn);
      modal.appendChild(zoomedImg);
      document.body.appendChild(modal);
    };

    track?.addEventListener("click", handleCarouselImageClick);

    return () => {
      track?.removeEventListener("click", handleCarouselImageClick);
    };
  }, []);

  return null;
}

function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M5 12l5 5 9-9" />
    </svg>
  );
}

function ShieldIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 3l7 4v5c0 5-3.5 8.5-7 9-3.5-.5-7-3.85-7-7.93V7z" />
      <path d="M9.5 12.5l1.8 1.8 3.2-3.3" />
    </svg>
  );
}

function SparklesIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 4l1.2 3.6L17 9l-3.8 1.4L12 14l-1.2-3.6L7 9l3.8-1.4z" />
      <path d="M5 19l1-2 2-1-2-1-1-2-1 2-2 1 2 1z" />
      <path d="M17 19l.5-1.5L19 17l-1.5-.5L17 15l-.5 1.5L15 17l1.5.5z" />
    </svg>
  );
}

function LayersIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 3l9 4.5-9 4.5-9-4.5z" />
      <path d="M3 12l9 4.5 9-4.5" />
      <path d="M3 16.5l9 4.5 9-4.5" />
    </svg>
  );
}

function SparkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 4l1.2 3.6L17 9l-3.8 1.4L12 14l-1.2-3.6L7 9l3.8-1.4z" />
    </svg>
  );
}

function RedditIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />
    </svg>
  );
}
