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
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';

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
          name: "Tech Solutions",          id: "#tech-solutions"},
        {
          name: "AI Tools",          id: "#ai-tools"},
        {
          name: "Prompts",          id: "#prompts"},
        {
          name: "About",          id: "#about"},
      ]}
      brandName="Khuroztek"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "plain"}}
      title="Solve Faster, Create Better."
      description="Khuroztek brings you curated tech solutions, AI tools, and ready-to-use prompts to simplify your digital workflow."
      testimonials={[
        {
          name: "Alex R.",          handle: "@alextech",          testimonial: "The ready-made prompts changed how I manage my emails.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-network-background-connecting-dots-technology-design_53876-160244.jpg?_wi=1",          imageAlt: "minimal tech background"},
        {
          name: "Jamie L.",          handle: "@jamiedev",          testimonial: "Practical solutions that actually work for my daily tasks.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-computer-wooden-table-night-work-desk_169016-50706.jpg?_wi=1",          imageAlt: "minimal tech background"},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/business-network-background-connecting-dots-technology-design_53876-160244.jpg?_wi=2"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne 
        names={["TechCorp", "InnovateAI", "DevFlow", "DataStream", "CloudSync"]}
        title="Trusted by Industry Leaders"
        description="We empower teams across the globe to build better, faster, and smarter."
        textboxLayout="default"
        useInvertedBackground={true}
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
          id: "s1",          title: "Speed Up Slow Devices",          tags: [
            "Hardware",            "Maintenance"],
          imageSrc: "http://img.b2bpic.net/free-photo/3d-robot-hand-show-three-fingers_107791-16438.jpg?_wi=2"},
        {
          id: "s2",          title: "Recover Lost Passwords",          tags: [
            "Security"],
          imageSrc: "http://img.b2bpic.net/free-photo/pencil-icon-front-side-white-background_187299-40187.jpg?_wi=2"},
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
          id: "p1",          brand: "Writing",          name: "ChatGPT",          price: "AI Tool",          rating: 5,
          reviewCount: "10k+",          imageSrc: "http://img.b2bpic.net/free-photo/3d-illustration-closed-black-gift-box_107791-18203.jpg"},
        {
          id: "p2",          brand: "Design",          name: "Midjourney",          price: "AI Tool",          rating: 5,
          reviewCount: "8k+",          imageSrc: "http://img.b2bpic.net/free-vector/film-industry-clapperboard-icon-isolated_24877-83465.jpg"},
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
          id: "pr1",          tag: "CV Writing",          price: "Professional",          period: "Drafting",          description: "Act as a professional CV writer and optimize this text...",          button: {
            text: "Copy Prompt"},
          featuresTitle: "Includes:",          features: [
            "Structure optimization",            "Action verbs"],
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
          id: "q1",          title: "Are these prompts free?",          content: "Yes, all our basic prompts are free to use."},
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
        variant: "plain"}}
      text="Have a specific request or suggestion? Let's connect on social media."
      buttons={[
        {
          text: "Twitter"},
        {
          text: "LinkedIn"},
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Khuroztek © 2024"
      leftLink={{
        text: "Terms",        href: "#"}}
      rightLink={{
        text: "Privacy",        href: "#"}}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}