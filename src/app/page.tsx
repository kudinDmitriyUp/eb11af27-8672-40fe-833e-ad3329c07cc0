"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardFour from '@/components/sections/feature/FeatureCardFour';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardNine from '@/components/sections/testimonial/TestimonialCardNine';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Zap, Shield, Activity, Heart } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="background-highlight"
      borderRadius="sharp"
      contentWidth="small"
      sizing="largeSizeExtraLargeSpacing"
      background="aurora"
      cardStyle="glass-flat"
      primaryButtonStyle="outline"
      secondaryButtonStyle="glass"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple 
          brandName="VITALIZE"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Products", id: "products" },
            { name: "Benefits", id: "features" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardScroll 
          tag="Premium Supplements"
          title="Elevate Your Performance"
          description="Scientifically formulated supplements designed to enhance energy, immunity, and overall wellness. Experience premium quality nutrition backed by decades of research."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764879579355-ukucrk03.jpg"
          imageAlt="Premium supplement bottles"
          buttons={[
            { text: "Explore Products", href: "products" },
            { text: "Learn More", href: "about" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout 
          tag="Our Story"
          title="Committed to Your Health"
          description="For over 20 years, VITALIZE has been delivering premium supplements that athletes, professionals, and wellness enthusiasts trust. We combine cutting-edge research with the finest natural ingredients."
          textboxLayout="default"
          useInvertedBackground="noInvert"
          imagePosition="right"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764879580155-ax8ie5fz.jpg"
          imageAlt="Our supplement manufacturing facility"
          bulletPoints={[
            {
              title: "Science-Backed",
              description: "Every formula tested and validated by certified nutritionists"
            },
            {
              title: "Premium Quality",
              description: "Sourced from top suppliers with rigorous quality control"
            },
            {
              title: "Transparent",
              description: "Full ingredient disclosure and third-party certification"
            },
            {
              title: "Results Driven",
              description: "Formulated for real performance and measurable benefits"
            }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardFour 
          title="Why Choose VITALIZE"
          description="Discover the benefits that make our supplements the choice of health-conscious individuals worldwide"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          animationType="slide-up"
          containerStyle="default"
          features={[
            {
              title: "Enhanced Energy",
              description: "Sustained vitality and mental clarity throughout your day with our premium energy complex",
              icon: Zap
            },
            {
              title: "Immune Support",
              description: "Strengthen your body's natural defense system with powerful immune-boosting nutrients",
              icon: Shield
            },
            {
              title: "Muscle Recovery",
              description: "Accelerate recovery and build lean muscle with our advanced protein and recovery blend",
              icon: Activity
            },
            {
              title: "Complete Nutrition",
              description: "Fill nutritional gaps with essential vitamins, minerals, and micronutrients your body needs",
              icon: Heart
            }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardThree 
          title="Our Product Line"
          description="Premium supplements expertly formulated for optimal health and performance"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          animationType="slide-up"
          containerStyle="default"
          gridVariant="uniform-all-items-equal"
          products={[
            {
              id: "1",
              name: "Daily Multivitamin Complex",
              price: "$29.99",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764879583872-akrxn5ly.jpg",
              imageAlt: "Daily multivitamin supplement",
              initialQuantity: 1
            },
            {
              id: "2",
              name: "Omega-3 Fish Oil Premium",
              price: "$34.99",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764879584608-namb5bxc.jpg",
              imageAlt: "Omega-3 fish oil capsules",
              initialQuantity: 1
            },
            {
              id: "3",
              name: "Performance Protein Powder",
              price: "$44.99",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764879585276-hdsz23gw.jpg",
              imageAlt: "Performance protein powder",
              initialQuantity: 1
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardNine 
          title="Trusted by Thousands"
          description="Real results from real people who made VITALIZE part of their wellness journey"
          variant="card"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          testimonials={[
            {
              id: "1",
              name: "Jessica Chen",
              role: "Fitness Coach at Elite Performance Academy",
              quote: "VITALIZE supplements transformed my energy levels and recovery. My clients have noticed the difference too.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764879585926-pz7jgzxo.jpg",
              imageAlt: "Jessica Chen"
            },
            {
              id: "2",
              name: "Marcus Rodriguez",
              role: "Professional Athlete, Marathon Runner",
              quote: "The quality and consistency are unmatched. These supplements are essential to my training regimen.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764879586630-rooayvmv.jpg",
              imageAlt: "Marcus Rodriguez"
            },
            {
              id: "3",
              name: "Sarah Mitchell",
              role: "Wellness Consultant at Holistic Health Center",
              quote: "My clients love the results. Transparent ingredients and real benefits. VITALIZE is my top recommendation.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764879587294-9338solb.jpg",
              imageAlt: "Sarah Mitchell"
            },
            {
              id: "4",
              name: "David Thompson",
              role: "CEO at Tech Startup",
              quote: "As a busy professional, VITALIZE keeps me sharp and energized. The difference is noticeable within days.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764879588267-29xqfw3k.jpg",
              imageAlt: "David Thompson"
            },
            {
              id: "5",
              name: "Linda Patel",
              role: "Retired Nurse, Wellness Advocate",
              quote: "At 65, I feel better than I did in my 50s. These supplements are life-changing for active aging.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764879588993-dz3wixtq.jpg",
              imageAlt: "Linda Patel"
            },
            {
              id: "6",
              name: "James Wilson",
              role: "Personal Trainer at Fitness Studios Network",
              quote: "I recommend VITALIZE to every client. Premium quality at fair prices. Outstanding value.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764879589539-4xxstrgx.jpg",
              imageAlt: "James Wilson"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase 
          title="Frequently Asked Questions"
          description="Get answers to common questions about our supplements, usage, and quality standards"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          animationType="smooth"
          faqs={[
            {
              id: "1",
              title: "Are your supplements safe?",
              content: "Yes, all VITALIZE supplements are formulated with safety as our top priority. Each product undergoes rigorous third-party testing and is manufactured in FDA-certified facilities following GMP standards."
            },
            {
              id: "2",
              title: "How long before I see results?",
              content: "Most users report noticeable benefits within 2-4 weeks of consistent use. Some benefits like increased energy may be felt within days. Results vary based on individual factors and product type."
            },
            {
              id: "3",
              title: "Can I take multiple supplements together?",
              content: "Yes, our supplements are designed to work together. However, we recommend consulting with your healthcare provider before combining with other medications or supplements."
            },
            {
              id: "4",
              title: "What is your return policy?",
              content: "We offer a 30-day money-back guarantee on all products. If you're not completely satisfied, simply return the product for a full refund, no questions asked."
            },
            {
              id: "5",
              title: "Are your products vegan and gluten-free?",
              content: "Many of our products are vegan and gluten-free. Please check individual product labels for specific dietary information. We clearly label all allergens and dietary specifications."
            },
            {
              id: "6",
              title: "How should I store my supplements?",
              content: "Store in a cool, dry place away from direct sunlight. Most supplements should be kept at room temperature. Refrigeration is not necessary unless specifically indicated on the label."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter 
          tag="Stay Updated"
          title="Join Our Wellness Community"
          description="Subscribe to receive exclusive wellness tips, new product announcements, and special member-only offers delivered to your inbox."
          useInvertedBackground="noInvert"
          inputPlaceholder="Enter your email address"
          buttonText="Subscribe Now"
          termsText="We respect your privacy. Unsubscribe anytime. Check our privacy policy for details."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase 
          logoText="VITALIZE"
          copyrightText="© 2025 VITALIZE Supplements. All rights reserved."
          columns={[
            {
              title: "Products",
              items: [
                { label: "Multivitamins", href: "products" },
                { label: "Omega-3", href: "products" },
                { label: "Protein", href: "products" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Contact", href: "contact" },
                { label: "FAQ", href: "faq" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "Returns", href: "#" },
                { label: "Shipping Info", href: "#" },
                { label: "Track Order", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}