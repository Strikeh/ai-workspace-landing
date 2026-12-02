"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { FadeIn } from "@/components/ScrollAnimation";

export function Footer() {
  return (
    <footer
      id="footer"
      className="border-t py-20 section relative overflow-hidden bg-[#050505] border-white/10"
    >
      <FadeIn className="mx-auto max-w-6xl px-6 md:px-10 lg:px-16 relative z-10">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo-dark.svg"
                alt="AI Workspace Logo"
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <h3 className="text-2xl font-bold text-white">AI Workspace</h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-md">
              The ultimate local-first extension for ChatGPT. Manage prompts,
              conversations, images, notes, and GPTs securely — without sending
              data to the cloud.
            </p>
            <p className="text-sm leading-relaxed text-slate-400 max-w-md">
              Also by us:{" "}
              <a
                href="https://stepsome.com/?utm_source=getaiworkspace&utm_medium=footer&utm_campaign=cross-promo"
                target="_blank"
                rel="noopener"
                className="text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                Stepsome
              </a>
              , product tours and demo videos for your web app.
            </p>
            <div className="flex gap-4">
              <a
                href="https://x.com/Strikeh82"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-colors"
              >
                <span className="sr-only">Twitter</span>
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a
                href="https://github.com/Strikeh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-colors"
              >
                <span className="sr-only">GitHub</span>
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/dirk-lammers-345a26397/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-colors"
              >
                <span className="sr-only">LinkedIn</span>
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://discord.gg/adx5DTrQEp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-colors"
              >
                <span className="sr-only">Discord</span>
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z" />
                </svg>
              </a>
              <a
                href="https://www.reddit.com/r/getAIWorkspace/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-colors"
              >
                <span className="sr-only">Reddit</span>
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-cyan-500">
              Features
            </h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/features"
                >
                  All Features
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/chatgpt-workspaces"
                >
                  ChatGPT Workspaces
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/organization"
                >
                  Folders &amp; Organization
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/prompt-library"
                >
                  Prompt Library
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/chatgpt-prompt-optimizer"
                >
                  Prompt Optimizer
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/chatgpt-ai-tags"
                >
                  AI Tags
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/chatgpt-minimap"
                >
                  Conversation Outline
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/chatgpt-side-chat"
                >
                  Side Chat
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/chatgpt-message-notes"
                >
                  Message Notes
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/chatgpt-bookmarks"
                >
                  Bookmarks
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/chatgpt-follow-up-suggestions"
                >
                  Follow-up Suggestions
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/chatgpt-conversation-branching"
                >
                  Tangent View
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/chatgpt-image-gallery"
                >
                  Image Gallery
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/chatgpt-text-highlighter"
                >
                  Text Highlighter
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/fix-chatgpt-lag"
                >
                  Fix ChatGPT Lag
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/chatgpt-themes"
                >
                  ChatGPT Themes (GPTheme)
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-cyan-500">
              Resources
            </h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/guides"
                >
                  All Guides
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/guides/how-to-organize-chatgpt-conversations"
                >
                  Organize ChatGPT Chats
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/guides/how-to-save-prompts-in-chatgpt"
                >
                  Save ChatGPT Prompts
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/guides/how-to-delete-multiple-chatgpt-conversations"
                >
                  Bulk Delete Chats
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/compare"
                >
                  Compare Alternatives
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/superpower-chatgpt-alternative"
                >
                  vs Superpower ChatGPT
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/compare/gpt-master"
                >
                  vs GPT Master
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/blog"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/affiliate"
                >
                  Affiliate Program
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-cyan-500">
              Solutions
            </h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/agencies"
                >
                  For Agencies
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/students"
                >
                  For Students
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/creators"
                >
                  For Creators
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/freelancers"
                >
                  For Freelancers
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/consultants"
                >
                  For Consultants
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/social-media-managers"
                >
                  For Social Media Managers
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/teams"
                >
                  For Teams
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-cyan-500">
              Support
            </h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/faq"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/#pricing"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/#roadmap"
                >
                  Roadmap
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/#contact"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="https://www.reddit.com/r/getAIWorkspace/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Reddit Community
                </a>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/privacy"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  href="/terms"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © 2025 AI Workspace. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <a
              href="https://nexus.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              Powered by Nexus
            </a>
            <span className="text-slate-600">|</span>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              All systems operational
            </div>
            <span className="text-slate-600">|</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 hover:text-cyan-400 transition-colors cursor-pointer"
            >
              Back to Top
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </FadeIn>
    </footer>
  );
}
