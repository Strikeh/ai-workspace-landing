## 2026-12-02 21:15
**Action:** Footer link to Stepsome ("Also by us")
**Files:**
- src/components/Footer.tsx (line under the brand description)
- src/app/blog/page.tsx (line under the copyright in the blog index footer)
**Summary:** Cross-promotion link to https://stepsome.com/ with utm_source=getaiworkspace&utm_medium=footer&utm_campaign=cross-promo. Pages without a footer (blog posts, prompt-library, privacy, terms, etc.) don't show it.
**Triggered by:** user

## 2026-12-02 20:30
**Action:** New blog "Built an App with ChatGPT? How to Onboard Your First Users" (onboard-users-chatgpt-built-app), saved as human-review; approved by the user and published the same day
**Files:**
- src/data/blog-posts.ts (new post at the top of blogPosts)
- public/images/blog/onboard-users-chatgpt-built-app/hero.jpg (Stepsome onboarding illustration, 1200x630)
- .seo-engine/data/content-map.yaml (registered, status human-review)
- .seo-engine/data/features.yaml (feat_prompt_library blog_refs)
- .seo-engine/data/seo-keywords.csv (onboard your first users)
**Summary:** Seven onboarding steps with reusable ChatGPT prompts for people who built an app with ChatGPT, ending with Stepsome (same author) as the no-code option. Stepsome links carry utm_source=getaiworkspace&utm_medium=blog&utm_campaign=onboarding-post. Links to /prompt-library, chatgpt-prompt-library and rork-ai-vs-no-code-ai-builders-2026. No SERP data collected.
**Triggered by:** user

## 2026-10-25 21:50
**Action:** AI Workspace Pro price change — $59/year ($4.92/mo) and $6.99/month (were $95.88/year and $9.99/month); lifetime stays $99
**Files:**
- src/app/page.tsx (pricing card), src/app/layout.tsx (Offer/AggregateOffer JSON-LD: 59, P1Y), src/app/faq/page.tsx, src/app/terms/page.tsx, src/app/chatgpt-{image-gallery,minimap,side-chat,workspaces}/page.tsx, src/data/guides.ts (6 FAQ answers)
- src/data/blog-posts.ts (ai-workspace-vs-everyone: TL;DR, price table, Round 7, FAQ; chatgpt-extension-pricing-comparison: update note, TL;DR, table, 3-year chart, analysis, FAQ, verdict, Toolbox bullet)
- Extension repo (SuperPrompt, uncommitted): UpgradeModal.tsx, UpgradeFlowDialog.tsx, i18nEn.ts, i18nResources.ts (EN/NL/FR price labels, save 30%)
- Stripe live (Getaiworkspace): new prices price_1UUXMwIYZFlvqSfwhRFvj3Ic ($59/yr, prod_TlaDqVuNI5sWdg) and price_1UUXN0IYZFlvqSfw21D2Ltm2 ($6.99/mo, prod_TlaCJbxoCjf1Be). Old prices left active for existing subscribers.
- Railway superprompt-api: STRIPE_PRICE_ID + STRIPE_PRICE_ID_ANNUAL -> new annual, STRIPE_PRICE_ID_MONTHLY -> new monthly (rollback: annual price_1TutCxIYZFlvqSfwYnD1I4Wv, monthly price_1TutCqIYZFlvqSfwBe796DiU)
**Summary:** Matches AI Toolbox's $59/year single-platform price while covering ChatGPT, Claude and Grok. Both comparison posts now claim cheapest monthly/annual/lifetime. Side effect: referral reward (= one month of the monthly price) drops to $6.99.
**Triggered by:** user

## 2026-10-25 21:15
**Action:** Updated "ChatGPT Extension Pricing: We Did the Math (2026)" (chatgpt-extension-pricing-comparison) with re-verified prices and corrected free-tier claims
**Files:**
- src/data/blog-posts.ts (pricing post: intro + visible "Updated October 25, 2026" note, TL;DR, price table, sources date, 3-year SVG chart redrawn, analysis paragraph, free-tier table, free-tier paragraph, competitor strengths, "who should choose", FAQ x4, final verdict, CTA copy)
- .seo-engine/data/content-map.yaml (last_updated + notes on the pricing post)
**Summary:** Closes open item 2 from the previous entry. AI Toolbox: $59/yr per module and $199 all-access lifetime (was "no annual" and $149). Post now concedes Toolbox $59/yr is the cheapest ChatGPT-only subscription while keeping the multi-platform/lifetime advantage. Free-tier table corrected against extension source v0.1.165 (export is Pro-only; 5 prompts; 5 highlights; 2-step chains; up to 3 workspaces). Removed "Firefox support" as a reason to pick Superpower (AI Workspace ships on Firefox). Kept original publish date; update shown in-post.
**Triggered by:** user

## 2026-10-25 20:30
**Action:** Drafted cluster blog "ChatGPT Extension Comparison: AI Workspace vs Everyone" (slug: ai-workspace-vs-everyone) for tc_chatgpt_extensions
**Files:**
- src/data/blog-posts.ts (new post at top, status human-review, category Comparison, ~2510 words; pillar best-chatgpt-chrome-extensions-2026 now links to its cluster pages incl. this one)
- public/images/blog/ai-workspace-vs-everyone/ (hero, scoreboard, export, prompt-manager — Higgsfield gpt_image_2_5, 1600px JPG)
- .seo-engine/data/content-map.yaml (registered post; FIXED pre-existing invalid YAML — the `blogs:` key sat below the Aug/Jul entries, moved it to line 2)
- .seo-engine/data/features.yaml (blog_refs on 7 features)
- .seo-engine/data/seo-keywords.csv (3 keywords mapped)
- .seo-engine/data/topic-clusters.yaml (cluster page added)
- .seo-engine/data/competitors.yaml (re-verified 2026-10-25: AI Toolbox all-access lifetime now $199 not $149, new $59/yr per-module annual + Teams plan; Superpower/GPT Master notes refreshed; Sider unverified — 403)
**Summary:** User-requested, deliberately over-the-top "vs everyone" piece in 7 rounds (export, prompts, organization, privacy, performance, platforms, price) against Superpower ChatGPT, AI Toolbox, GPT Master and Sider; concedes the platform round to AI Toolbox (Gemini) and has an honest "where competitors win" section. Competitor facts re-verified on official sites; our export/prompt claims verified against extension source v0.1.165. No SERP data (direct user request).
**⚠️ Open items for human review:**
1. EXTENSION BUG — ExportChatsDialog.tsx ("Export All"/date range): PDF option falls through to plain text and saves as .txt (generateConversationPdf imported but never called). The post deliberately does not claim PDF for that dialog.
2. STALE CLAIM — chatgpt-extension-pricing-comparison says free tier exports PDF/MD/TXT/JSON, but the code gates all export dialogs behind Pro (canExport=false on Free). Also its Toolbox lifetime ($149) and "no annual" are now outdated ($199, $59/yr).
3. Direct jsPDF export strips non-Latin-1 characters (CJK, Cyrillic, Greek, Arabic, emoji). Post steers those users to the print view.
**Triggered by:** user

## 2026-08-16 06:40
**Action:** Drafted pillar page "Prompt Management: Complete Guide to Reusable Prompts" (slug: prompt-management-guide) for cluster tc_prompt_management (q_002)
**Files:**
- src/data/blog-posts.ts (new post at top, status human-review, category Guides, 2815 words, inline SVG lifecycle diagram, 6 images)
- src/data/blog-posts.ts (chatgpt-prompt-library: added the pending pillar link in the intro — its content-map note asked for this once the pillar went live)
- public/images/blog/prompt-management-guide/hero.jpg (Higgsfield nano_banana_pro, 16:9, resized 1200x675, 91KB)
- .seo-engine/data/content-map.yaml (registered post; recorded cannibalization conflict)
- .seo-engine/data/content-queue.yaml (q_002 -> human-review with published slug/date; q_006 note updated)
- .seo-engine/data/topic-clusters.yaml (tc_prompt_management pillar now human-review + blog_slug; corrected chatgpt-prompt-library cluster page from "planned" to "human-review" — it was already live)
- .seo-engine/data/seo-keywords.csv ("prompt management" mapped to the pillar)
- .seo-engine/data/features.yaml (blog_refs added to 8 prompt features; feat_template_variables description rewritten with the full typed-variable syntax; feat_prompt_chains flagged as possibly-stale WIP status; feat_prompt_history note about the Recent prompts auto-capture surface)
**Summary:** Pillar covering all mandatory sections (definition, why it matters, five stages/types, step-by-step, best practices, common mistakes, tools, FAQ). Unique angle: the five-stage lifecycle — capture, structure, templatize, retrieve, maintain — with retrieval named as the stage where libraries actually die. Main information gain: the complete typed-variable syntax table (dropdown, slider, date, checkbox, regex validation, conditional :if(), repeaters, file upload), documented from the live UI, which features.yaml had reduced to plain {{topic}} placeholders. Body uses 5 existing real product screenshots from public/images/blog/prompt-management/ rather than stock. E-E-A-T: Gimme Video testimonial + CWS review link + 4.5-star rating + first-hand 200+ prompt library experience. Competitor strengths led with, both flagged as last-check claims. No SERP data (user opted to proceed).
**⚠️ Open items for human review:**
1. CANNIBALIZATION — legacy post how-do-i-organize-chatgpt-prompts-guide (Jan 18 2026) is titled "How Do I Organize ChatGPT Prompts? The Complete Guide to Prompt Management" and is NOT registered in content-map. It now competes with this pillar on the pillar keyword. Recommended: retitle it to its question keyword only, trim the excerpt, and link it up to the pillar. NOT changed — needs approval.
2. feat_prompt_chains is "wip" in features.yaml but ships a full builder UI in the screenshots. Confirm and flip to "available".
3. The prompt manager UI shows a Gemini platform button; config.yaml and all marketing say ChatGPT, Claude & Grok only. Gemini was deliberately NOT claimed in this post. Resolve which is correct.
**Triggered by:** user

## 2026-07-19 14:00
**Action:** Drafted 3-way pricing comparison blog "ChatGPT Extension Pricing: We Did the Math (2026)" (slug: chatgpt-extension-pricing-comparison) + fresh competitor verification
**Files:**
- src/data/blog-posts.ts (new post at top, status human-review, category Comparison, inline SVG 3-year-cost chart)
- public/images/blog/chatgpt-extension-pricing-comparison/hero.jpg (Higgsfield-generated)
- .seo-engine/data/competitors.yaml (MAJOR update: Superpower website moved to spchatgpt.com; full pricing verified $15/mo, $120/yr, no lifetime, free-tier limits; feature matrix corrected — SP now HAS highlights, tree map, reference chats, variables, optimizer (all verified 2026-07-19). ChatGPT Toolbox fully verified: $9.99/mo per platform, $99/platform or $149 all-access lifetime, tight free tier, 4 platforms incl. Gemini)
- .seo-engine/data/content-map.yaml (registered post; flagged ai-workspace-vs-superpower-chatgpt-workspaces needs_update for outdated feature claims)
- .seo-engine/data/content-queue.yaml (added q_014, human-review)
- .seo-engine/data/seo-keywords.csv (added chatgpt extension pricing, superpower chatgpt pricing, chatgpt toolbox pricing)
**Summary:** User-requested price-focused comparison. All prices verified same-day via spchatgpt.com/pricing and ai-toolbox.co. Key story: $7.99/mo annual (vs $10/$9.99-per-platform) and $99 all-platform lifetime (vs none/$149). Competitor strengths acknowledged first (SP audio/voice/queue/Firefox; Toolbox Gemini/enterprise/i18n). Discovered Feb comparison post has outdated "SP lacks X" claims — flagged for update, NOT silently fixed. No SERP data (user opted to proceed).
**Triggered by:** user

## 2026-07-19 12:00
**Action:** Drafted news-driven thought leadership blog "ChatGPT Work Is Here: What OpenAI's Agent Means for You" (slug: chatgpt-work-agent-explained) + 2 AI-generated images
**Files:**
- src/data/blog-posts.ts (new post at top of array, status human-review, date Jul 19 2026, category Productivity)
- public/images/blog/chatgpt-work-agent-explained/hero.jpg + output-overload.jpg (Higgsfield nano banana, 16:9, compressed to ~100KB JPGs via sharp)
- .seo-engine/data/content-map.yaml (registered post)
- .seo-engine/data/content-queue.yaml (added q_013, status human-review)
- .seo-engine/data/seo-keywords.csv (added "chatgpt work", "chatgpt work agent")
- .seo-engine/data/features.yaml (blog_refs added on 8 features)
**Summary:** Topical post on the July 9, 2026 ChatGPT Work + GPT-5.6 launch. Angle: agents make organization more important, not less — the bottleneck shifts to managing/reviewing agent output. Facts verified via OpenAI announcement, Bloomberg/BNN, releasebot.io. No SERP/PAA data (breaking-news topic) — FAQ is editorial; flagged for review. E-E-A-T: Deniz testimonial, 73%/80% metrics, CWS review link. Internal links to pillar guide, organize-2026 and thread-trimming posts. TypeScript check passed.
**Triggered by:** user

## 2026-06-14 00:00
**Action:** Wired the existing Prompt Optimizer feature page sitewide + registered it in the SEO engine
**Files:**
- src/app/page.tsx (added "Prompt Optimizer" to PRO pricing list with a 🔥 HOT badge)
- src/components/FeatureShowcase.tsx (added Prompt Optimizer as first item in the "Prompts" tab, Wand2 icon, NEW badge, links to /chatgpt-prompt-optimizer)
- src/components/CompleteFeatureMatrix.tsx (added "Prompt Optimizer ✨" to the PROMPTS category + link branch to /chatgpt-prompt-optimizer)
- src/components/Footer.tsx (added Prompt Optimizer link to Features column)
- .seo-engine/data/features.yaml (registered feat_prompt_optimizer under cat_prompt_management/sub_prompt_advanced)
- .seo-engine/data/competitors.yaml (added feat_prompt_optimizer to feature_matrix; competitors unverified, GPT Master noted as having it)
**Summary:** The /chatgpt-prompt-optimizer page (one-click rewrite of weak drafts, side-by-side compare, preserves {{variables}}, Pro AI + free quick-optimize; backend internally "superprompt") already existed and was in the features hub + /compare/gpt-master, but was missing from pricing, the homepage showcase/matrix, the footer, and the engine data. Filled all those gaps, kept the SEO-aligned "Prompt Optimizer" name. No new keyword/SERP research (no SERP data provided); blog_refs left empty. Sitemap already had no per-feature entry pattern needing this route. Did NOT add an unverified Superpower row to the homepage competitor table (rule #3).
**Triggered by:** user

## 2026-06-12 00:00
**Action:** Added Side Chat feature page + sitewide wiring (new Pro feature shipped in the extension)
**Files:**
- src/app/chatgpt-side-chat/page.tsx (new — keyword-first "/chatgpt-side-chat", Quick Answer, comparison table, how-it-works, feature grid, honest data/privacy section, FAQPage+Breadcrumb JSON-LD, inline CSS mock of the panel as hero visual)
- src/app/features/page.tsx (added Side Chat card, "New" badge, MessageSquare icon)
- src/components/Footer.tsx (added Side Chat link to Features column)
- src/app/sitemap.ts (added /chatgpt-side-chat)
- .seo-engine/data/features.yaml (registered feat_side_chat under cat_advanced/sub_conversation_tools)
**Summary:** Side Chat = select a passage in ChatGPT → ask a follow-up in a side panel (context-aware, streamed, markdown), main thread untouched. Pro feature, ChatGPT-only v1. Page is transparent that this is the one feature needing a backend round-trip (selection+question sent to server, content not stored) vs the otherwise local-first product. Closes the gap with competitor GPT Master's Side Chat. Build passes; route prerendered static.
**Triggered by:** user

## 2026-06-11 00:00
**Action:** Competitor analysis of GPT Master (gptmaster.app) + major site expansion: features hub, 4 feature pages, guides section (10), compare section (3), FAQ page
**Files:**
- .seo-engine/data/competitors.yaml (added comp_gpt_master, fully verified 2026-06-11)
- src/app/features/page.tsx (new features hub, links all 9 feature pages)
- src/app/chatgpt-workspaces/page.tsx (new — primary "chatgpt workspaces" keyword, FAQPage schema)
- src/app/chatgpt-conversation-branching/page.tsx (new — Tangent View, FAQPage schema)
- src/app/chatgpt-image-gallery/page.tsx (new — FAQPage schema)
- src/app/chatgpt-minimap/page.tsx (new — Smart Conversation Outline targeting "chatgpt minimap", FAQPage schema)
- src/data/guides.ts + src/app/guides/page.tsx + src/app/guides/[slug]/page.tsx (new — 10 how-to guides, HowTo+FAQPage schema)
- src/data/compare-pages.ts + src/app/compare/page.tsx + src/app/compare/[slug]/page.tsx (new — vs GPT Master, vs ChatGPT Projects, vs manual organization)
- src/app/faq/page.tsx (new — 34 questions in 5 categories, FAQPage schema)
- src/app/organization/layout.tsx + src/app/prompt-library/layout.tsx (new — pages previously had NO metadata)
- src/components/Footer.tsx (restructured: Features/Resources/Solutions/Support columns)
- src/app/sitemap.ts (added all new pages + previously missing /organization, /affiliate)
- src/app/page.tsx (fixed stale FAQ answer: Edge/Firefox ARE supported)
**Summary:** Cloned GPT Master's proven SEO architecture (keyword-first root URLs, Quick Answer boxes, comparison tables, persona use cases, standardized FAQs, freshness stamps) while exploiting their blind spots: multi-platform (Claude/Grok) keywords, "workspace" framing, export/backup topics, vs-GPT-Master comparison (nobody targets them), and FAQPage/HowTo JSON-LD (their schema unconfirmed). Guides deliberately product-tutorial format to avoid cannibalizing existing informational blogs.
**Triggered by:** user (competitor analysis request)

## 2026-06-06 00:00
**Action:** Drafted blog "ChatGPT Prompt Library: Build & Organize Your Best Prompts" (q_006)
**Files:**
- src/data/blog-posts.ts (added BlogPost: slug "chatgpt-prompt-library", ~1750 words)
- public/images/blog/chatgpt-prompt-library/ (added 4 Pexels images: hero, scattered-prompts, organized-library, focused-typing)
- .seo-engine/data/content-map.yaml (registered blog)
- .seo-engine/data/features.yaml (added blog_refs to feat_prompt_library, feat_quick_slash_access, feat_pin_favorite_prompts, feat_template_variables, feat_export_share_prompts)
- .seo-engine/data/seo-keywords.csv (mapped "chatgpt prompt library" → chatgpt-prompt-library, status human-review)
- .seo-engine/data/content-queue.yaml (q_006 → human-review, published_slug set)
**Summary:** Cluster page for tc_prompt_management targeting "chatgpt prompt library". Build-from-scratch angle (5-step system), answer-first intro + TL;DR + 5-question FAQ. E-E-A-T: Gimme Video testimonial, 200+ prompt personal experience, 4.5★ CWS. Internal links to /prompt-library, getting-started, chatgpt-for-blogging; one external link (Microsoft Work Trend Index 2025). Images self-hosted from Pexels (Pexels License). tsc --noEmit passes. NOTE: no SERP analysis (user opted to proceed); pillar q_002 not yet published so pillar internal link is pending.
**Triggered by:** user

## 2026-03-27 00:00
**Action:** SEO Content Engine initialized
**Files:** 
- .seo-engine/config.yaml (created)
- .seo-engine/data/features.yaml (created — 42 features across 7 categories)
- .seo-engine/data/competitors.yaml (created — 3 competitors, 20 feature matrix entries)
- .seo-engine/data/seo-keywords.csv (created — 25 seed keywords)
- .seo-engine/data/topic-clusters.yaml (created — 4 clusters, 24 pages)
- .seo-engine/data/content-map.yaml (created — 12 existing blogs registered)
- .seo-engine/data/content-queue.yaml (created — 12 queued ideas)
- .seo-engine/templates/blog-frontmatter.yaml (created)
- .seo-engine/templates/blog-structures.yaml (created — 6 blog types)
- .seo-engine/templates/comparison-template.md (created)
- .seo-engine/templates/tone-guide.md (created)
- .seo-engine/logs/changelog.md (created)
- .seo-engine/USAGE-GUIDE.md (created)
- CLAUDE.md (created)
**Summary:** Full SEO engine setup from project scan. Extracted features from 15 landing page/component files and 12 existing blog posts. Generated seed keywords from primary topics + features + competitor patterns. Designed 4 topic clusters with pillar/cluster architecture. Registered all 12 blogs with feature/competitor cross-references. Queued 12 blog ideas (3 high-priority pillars, 2 competitor comparisons, 5 cluster pages, 2 supporting).
**Triggered by:** user (initial setup)
