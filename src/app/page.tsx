"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="small"
        sizing="largeSmallSizeLargeTitles"
        background="none"
        cardStyle="solid"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Tech Solutions",
          id: "#tech-solutions",
        },
        {
          name: "AI Tools",
          id: "#ai-tools",
        },
        {
          name: "Prompts",
          id: "#prompts",
        },
        {
          name: "About",
          id: "#about",
        },
      ]}
      brandName="Khuroztek"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="Solve Faster, Create Better."
      description="Khuroztek brings you curated tech solutions, AI tools, and ready-to-use prompts to simplify your digital workflow."
      testimonials={[
        {
          name: "Alex R.",
          handle: "@alextech",
          testimonial: "The ready-made prompts changed how I manage my emails.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-network-background-connecting-dots-technology-design_53876-160244.jpg?_wi=1",
          imageAlt: "minimal tech background",
        },
        {
          name: "Jamie L.",
          handle: "@jamiedev",
          testimonial: "Practical solutions that actually work for my daily tasks.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-computer-wooden-table-night-work-desk_169016-50706.jpg?_wi=1",
          imageAlt: "minimal tech background",
        },
        {
          name: "Sam B.",
          handle: "@samAI",
          testimonial: "Found incredible AI tools I didn't know existed.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/3d-robot-hand-show-three-fingers_107791-16438.jpg?_wi=1",
          imageAlt: "minimal tech background",
        },
        {
          name: "Taylor P.",
          handle: "@taylorCodes",
          testimonial: "Khuroztek is my go-to for quick tech fixes.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pencil-icon-front-side-white-background_187299-40187.jpg?_wi=1",
          imageAlt: "minimal tech background",
        },
        {
          name: "Morgan D.",
          handle: "@morganBuilds",
          testimonial: "Streamlined my entire design workflow with their prompts.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/technology-integrated-everyday-life_23-2151887052.jpg?_wi=1",
          imageAlt: "minimal tech background",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/business-network-background-connecting-dots-technology-design_53876-160244.jpg?_wi=2"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/low-poly-background-with-connecting-lines-dots_1048-6496.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/abstract-technology-background-connecting-dots-digital-network-design_53876-160254.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/abstract-technology-background-connecting-dots-digital-network-design_53876-160267.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/abstract-low-poly-background-with-connecting-dots-lines_1048-5910.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/blank-card-with-small-decorative-vases-sunlight_24972-3027.jpg",
          alt: "User 5",
        },
      ]}
      avatarText="Join 10k+ professionals"
      marqueeItems={[
        {
          type: "text",
          text: "Productivity",
        },
        {
          type: "text",
          text: "AI Integration",
        },
        {
          type: "text",
          text: "Workflow Optimization",
        },
        {
          type: "text",
          text: "Tech Maintenance",
        },
        {
          type: "text",
          text: "Data Security",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="About Khuroztek"
      description="We are a platform dedicated to practical technology. Our mission is to solve everyday problems with direct, easy-to-follow content and AI-driven efficiency. We simplify complexity so you can focus on productivity."
      imageSrc="http://img.b2bpic.net/free-photo/top-view-computer-wooden-table-night-work-desk_169016-50706.jpg?_wi=2"
    />
  </div>

  <div id="tech-solutions" data-section="tech-solutions">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "s1",
          title: "Speed Up Slow Devices",
          tags: [
            "Hardware",
            "Maintenance",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/3d-robot-hand-show-three-fingers_107791-16438.jpg?_wi=2",
        },
        {
          id: "s2",
          title: "Recover Lost Passwords",
          tags: [
            "Security",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/pencil-icon-front-side-white-background_187299-40187.jpg?_wi=2",
        },
        {
          id: "s3",
          title: "Optimize Battery Life",
          tags: [
            "Utility",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/technology-integrated-everyday-life_23-2151887052.jpg?_wi=2",
        },
      ]}
      title="Tech Solutions"
      description="Practical steps to resolve common tech problems quickly."
    />
  </div>

  <div id="ai-tools" data-section="ai-tools">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Writing",
          name: "ChatGPT",
          price: "AI Tool",
          rating: 5,
          reviewCount: "10k+",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-illustration-closed-black-gift-box_107791-18203.jpg",
        },
        {
          id: "p2",
          brand: "Design",
          name: "Midjourney",
          price: "AI Tool",
          rating: 5,
          reviewCount: "8k+",
          imageSrc: "http://img.b2bpic.net/free-vector/film-industry-clapperboard-icon-isolated_24877-83465.jpg",
        },
        {
          id: "p3",
          brand: "Programming",
          name: "GitHub Copilot",
          price: "AI Tool",
          rating: 5,
          reviewCount: "5k+",
          imageSrc: "http://img.b2bpic.net/free-photo/hands-holding-up-colorful-letters-forming-word-data_53876-165240.jpg",
        },
        {
          id: "p4",
          brand: "Video",
          name: "Runway ML",
          price: "AI Tool",
          rating: 5,
          reviewCount: "3k+",
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-electronics-logos-pack_23-2148971356.jpg",
        },
        {
          id: "p5",
          brand: "Writing",
          name: "Claude",
          price: "AI Tool",
          rating: 5,
          reviewCount: "7k+",
          imageSrc: "http://img.b2bpic.net/free-photo/history-icon-front-side_187299-39474.jpg",
        },
        {
          id: "p6",
          brand: "Design",
          name: "Canva Magic",
          price: "AI Tool",
          rating: 5,
          reviewCount: "9k+",
          imageSrc: "http://img.b2bpic.net/free-vector/code-logo-pack-flat-design_23-2148822421.jpg",
        },
      ]}
      title="Best AI Websites"
      description="Our curated list of tools to boost your daily productivity."
    />
  </div>

  <div id="prompts" data-section="prompts">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "pr1",
          tag: "CV Writing",
          price: "Professional",
          period: "Drafting",
          description: "Act as a professional CV writer and optimize this text...",
          button: {
            text: "Copy Prompt",
          },
          featuresTitle: "Includes:",
          features: [
            "Structure optimization",
            "Action verbs",
            "Keyword injection",
          ],
        },
        {
          id: "pr2",
          tag: "Emails",
          price: "Formal",
          period: "Writing",
          description: "Draft a formal email to a client explaining project status...",
          button: {
            text: "Copy Prompt",
          },
          featuresTitle: "Includes:",
          features: [
            "Professional tone",
            "Concise delivery",
            "Clear call-to-action",
          ],
        },
        {
          id: "pr3",
          tag: "Content",
          price: "Blog Post",
          period: "Drafting",
          description: "Write a 500-word blog post about the benefits of AI...",
          button: {
            text: "Copy Prompt",
          },
          featuresTitle: "Includes:",
          features: [
            "SEO focus",
            "Engagement hooks",
            "Research integration",
          ],
        },
      ]}
      title="Ready-made Prompts"
      description="Copy, paste, and achieve your goals with our optimized prompts."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Are these prompts free?",
          content: "Yes, all our basic prompts are free to use.",
        },
        {
          id: "q2",
          title: "How often do you add new AI tools?",
          content: "We update our lists weekly.",
        },
        {
          id: "q3",
          title: "Can I suggest a solution?",
          content: "Yes, please contact us.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/minimalist-office-interior-design_23-2151826270.jpg"
      title="Frequently Asked Questions"
      description="Answers to commonly asked questions about our tools."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      text="Have a specific request or suggestion? Let's connect on social media."
      buttons={[
        {
          text: "Twitter",
        },
        {
          text: "LinkedIn",
        },
        {
          text: "TikTok",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Khuroztek © 2024"
      leftLink={{
        text: "Terms",
        href: "#",
      }}
      rightLink={{
        text: "Privacy",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
