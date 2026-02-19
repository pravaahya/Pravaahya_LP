# **Pravaahya: High-Converting Landing Page PRD**

## **Table of Contents**

1. [Executive Summary](https://www.google.com/search?q=%23executive-summary)  
2. [Technical Stack & Structure](https://www.google.com/search?q=%23technical-stack--structure)  
3. [Design System & Brand Identity](https://www.google.com/search?q=%23design-system--brand-identity)  
4. [Mobile Robustness](https://www.google.com/search?q=%23mobile-robustness)  
5. [SEO & Discoverability](https://www.google.com/search?q=%23seo--discoverability)  
6. [Performance Requirements](https://www.google.com/search?q=%23performance-requirements)  
7. [Information Architecture](https://www.google.com/search?q=%23information-architecture)  
8. [Page Specifications](https://www.google.com/search?q=%23page-specifications)  
9. [Blog Infrastructure](https://www.google.com/search?q=%23blog-infrastructure)  
10. [Analytics & Tracking](https://www.google.com/search?q=%23analytics--tracking)  
11. [Development Plan](https://www.google.com/search?q=%23development-plan)  
12. [Visual Asset Manifest](https://www.google.com/search?q=%23visual-asset-manifest)

## **Executive Summary**

**Pravaahya** is a sustainable lifestyle brand bridging the gap between "raw recycled" goods and "high-end luxury." We create heirloom-quality home decor (tableware, organizers) from waste streams, emphasizing Indian storytelling and circularity.

The goal of this landing page is to validate the "Conscious Luxury" value proposition. It must feel like an artisan's studio meets a modern penthouse—serene, grounded, and sophisticated. The site serves two distinct personas: the "Conscious Aestheticist" (B2C consumer) and the "Corporate Gifting Manager" (B2B lead). The UI must balance high-impact storytelling with clear conversion paths for both.

## **Technical Stack & Structure**

### **Core Stack (Non-Negotiable)**

| Layer | Technology | Version | Notes |
| :---- | :---- | :---- | :---- |
| **Framework** | React | 18.x | Functional components, hooks only |
| **Build** | Vite | 5.x | Fast HMR, optimized builds |
| **Language** | TypeScript | 5.x | Strict mode enabled |
| **Styling** | Tailwind CSS | 3.x | **NOT v4**. Use tailwind-merge and clsx for utilities |
| **Animation** | Framer Motion | 10.x+ | Scroll-triggered fade-ups, smooth transitions |
| **Icons** | Lucide React | Latest | **NO EMOJIS**. Use specifically curated thin-stroke icons |
| **Deployment** | Vercel | — | Edge functions for API routes |

### **Project Structure**

src/  
├── components/  
│   ├── ui/           \# Button, Card, Input, Badge, SectionHeading  
│   ├── sections/     \# Hero, StoryGrid, CorporateBanner, Footer  
│   └── layout/       \# Navbar, MobileMenu, LayoutWrapper  
├── pages/            \# Home, Shop, Story (About), Corporate, Blog  
├── hooks/            \# useScrollLock, useMediaQuery  
├── lib/              \# utils.ts, constants.ts, types.ts  
├── styles/           \# globals.css (Tailwind directives)  
└── content/          \# Blog MDX files

## **Design System & Brand Identity**

### **Philosophy**

* **Mood:** "Quiet Luxury & Raw Truth." Serene, textural, grounded.  
* **Chiaroscuro:** Use light and shadow in UI depth (subtle borders, soft glows) rather than flat colors.  
* **No Fluff:** If it doesn't sell the "Story" or the "Product," remove it.

### **Color Palette (Tailwind Config)**

Implement these exact colors in tailwind.config.js:

* **Primary (Midnight Flow):** \#003459 (Deep Blue \- Headings, Primary Buttons)  
* **Secondary (Forest Depth):** \#146321 (Deep Green \- Sustainable accents, Success states)  
* **Background (Raw Silk):** \#F4F1EA (Warm Off-White \- Main background)  
* **Text (River Stone):** \#546A76 (Muted Grey/Blue \- Body text)  
* **Accent (Antique Brass):** \#C5A065 (Gold \- Highlights, borders, "Story Card" elements)  
* **Neutral Scale:**  
  * neutral-50: \#F9F8F6  
  * neutral-900: \#1A202C

### **Typography**

* **Headings:** *Playfair Display* (Google Font alternative to Haton). Weights: 400, 700\.  
  * Use for: Hero titles, Section headers, Product names.  
* **Body:** *Montserrat* (Google Font). Weights: 300, 400, 500\.  
  * Use for: Paragraphs, UI elements, Buttons.

### **Component Styling Rules**

* **Buttons:**  
  * *Primary:* bg-\[\#003459\] text-\[\#F4F1EA\] hover:bg-\[\#002845\] rounded-sm uppercase tracking-widest text-xs font-semibold px-8 py-3  
  * *Secondary:* border border-\[\#003459\] text-\[\#003459\] hover:bg-\[\#003459\] hover:text-\[\#F4F1EA\] rounded-sm uppercase tracking-widest text-xs px-8 py-3 transition-all  
* **Cards:** Minimalist. No heavy shadows. Use 1px borders in Accent/20 or River Stone/10.  
* **Corners:** Slightly rounded (rounded-sm or rounded-md)—avoid fully circular pills unless for tags.  
* **Icons:** lucide-react with strokeWidth={1.5} to match the "Fine-line botanical" aesthetic.

## **Mobile Robustness**

### **Critical Viewport Rules**

/\* src/styles/globals.css \*/  
html, body {  
  overflow-x: hidden;  
  background-color: \#F4F1EA; /\* Raw Silk \*/  
  color: \#546A76; /\* River Stone \*/  
  \-webkit-tap-highlight-color: transparent;  
}

### **Mobile Requirements**

1. **Menu:** Full-screen overlay using AnimatePresence. Background: \#003459. Text: \#F4F1EA.  
2. **Tap Targets:** All buttons/links must include min-h-\[44px\] and min-w-\[44px\] hit areas.  
3. **Scroll:** strictly vertical. Any horizontal carousels (e.g., Testimonials) must use CSS snap or swiper logic with visible scrollbars hidden.  
4. **Font Sizes:** Input fields must be text-base (16px) to prevent iOS zoom.

## **SEO & Discoverability**

### **Meta Strategy**

* **Title Template:** {Page Title} | Pravaahya \- Heirloom Sustainable Decor  
* **Description:** "Crafted from waste, designed for luxury. Discover Pravaahya's collection of sustainable home decor and corporate gifts. Made in India."

### **Structured Data (JSON-LD)**

Implement Organization schema on the homepage:

{  
  "@context": "\[https://schema.org\](https://schema.org)",  
  "@type": "Organization",  
  "name": "Pravaahya",  
  "url": "\[https://pravaahya.com\](https://pravaahya.com)",  
  "logo": "\[https://pravaahya.com/logo.png\](https://pravaahya.com/logo.png)",  
  "sameAs": \["\[https://instagram.com/pravaahya\](https://instagram.com/pravaahya)"\],  
  "description": "Heirloom sustainable home decor turned from waste into culturally rich artifacts."  
}

## **Performance Requirements**

* **Lighthouse:** \>90 on Performance, \>95 on Accessibility.  
* **Images:** All strictly WebP format.  
* **Fonts:** Preload Playfair Display and Montserrat. Use font-display: swap.  
* **Lazy Loading:** Apply loading="lazy" to all images below the fold.  
* **Animations:** Use will-change: opacity, transform sparingly.

## **Information Architecture**

### **Sitemap**

* / (Home)  
* /shop (Collection)  
* /corporate (B2B Landing)  
* /story (About/Process)  
* /blog (Journal)

### **Navigation**

* **Header:** Shop, Corporate, Our Story. Right side: Cart (Icon), CTA ("Get Catalogue").  
* **Footer:** Shop Links, Legal (Privacy, Terms), Social Icons, Newsletter Signup.

## **Page Specifications**

### **1\. Homepage (/)**

**Meta Title:** Pravaahya | Sustainable Luxury Home Decor & Corporate Gifting

**Section 1: Hero (Above Fold)**

* **Visual:** Full-screen video loop (muted) or high-res image showing sunlight hitting a textured recycled coaster.  
* **Headline:** "From The Flow to Your Home." (Playfair Display, 4xl md:6xl)  
* **Subhead:** "Heirloom-quality decor crafted from the silent remnants of timber and textile."  
* **Primary CTA:** "Collect the Story" (Links to /shop).  
* **Secondary CTA:** "Corporate Gifting" (Ghost button).

**Section 2: Social Proof (The Trust Bar)**

* **Content:** "Trusted partners in sustainability:"  
* **Visual:** Monochromatic logos (opacity 60%) of potential corporate partners or media mentions (if any). If none, use specific impact stats: "100+ Artisans Supported | 500kg Waste Diverted".

**Section 3: The Concept (Problem/Solution)**

* **Layout:** Split screen. Left: Text. Right: Image.  
* **Headline:** "Luxury Shouldn't Cost the Earth."  
* **Copy:** "We bridge the gap between raw recycling and refined living. Each piece carries a narrative of its origin—from discarded textile scraps to your coffee table."  
* **Visual:** Close up macro shot of material texture.

**Section 4: Featured Collection (Shop)**

* **Type:** 3-Column Grid.  
* **Items:**  
  1. The Coaster Set (Wood Shavings)  
  2. The Organizer Tray (Textile Waste)  
  3. The Accent Vase (Mixed Media)  
* **Card Details:** Image, Title, Price, small badge: "Diverted 50g Waste".

**Section 5: How It Works (The "Flow")**

* **Layout:** Horizontal process steps with Lucide Icons.  
  1. *Icon: Recycle (Loop)* \- **Sourcing:** "Reclaiming specific waste streams."  
  2. *Icon: Hammer (Gavel)* \- **Crafting:** "Handmade by artisan clusters."  
  3. *Icon: Heart (HandHeart)* \- **Living:** "A second life in your home."

**Section 6: The "Story Card" Feature (Differentiation)**

* **Visual:** A graphic showing the physical card that comes with the product.  
* **Copy:** "More than decor. Every Pravaahya piece comes with a Story Card tracking its journey from landfill to luxury."

**Section 7: Corporate Gifting (B2B Hook)**

* **Background:** Deep Midnight Flow (\#003459). Text: Raw Silk (\#F4F1EA).  
* **Headline:** "Gifts That Define Your Values."  
* **Copy:** "Impress clients with gifts that meet your CSR goals. verifiable impact, premium packaging."  
* **CTA:** "Download Corporate Catalogue."

**Section 8: Footer**

* **Links:** Shop, About, Corporate, Contact.  
* **Newsletter:** "Join the Flow \- Get updates on new drops."

### **2\. Corporate Gifting Page (/corporate)**

* **Goal:** Lead generation (Form submit).  
* **Hero:** Professional setting, office desk with Pravaahya products.  
* **Key Benefits:** "CSR Compliant," "Custom Branding," "Premium Packaging."  
* **Form:** Name, Company, Quantity needed (Dropdown: 50-100, 100-500, 500+), Email.

## **Blog Infrastructure**

* **Folder:** /src/content/blog/  
* **Format:** MDX.  
* **Features:**  
  * Reading time estimate.  
  * "Shop the look" products related to the post.  
  * Tags: \#Sustainability, \#ArtisanStories, \#InteriorDesign.

**Template:**

\---  
title: "Why 'Perfect' Decor is Boring: The Rise of Wabi-Sabi"  
description: "How embracing imperfections in recycled materials creates a warmer home."  
date: "2026-02-20"  
author: "Pravaahya Editorial"  
image: "/images/blog/wabi-sabi-cover.jpg"  
tags: \["Design", "Sustainability"\]  
\---

