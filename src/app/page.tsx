"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Building, Calendar, Compass, Heart, MapPin, Palette, Star, Users } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="slide-background"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Destinations", id: "destinations" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="MVP Travels"
          button={{
            text: "Start Journey",
            href: "contact"
          }}
        />
      </div>
      
      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Discover Authentic Cultural Experiences"
          description="Immerse yourself in local traditions, connect with communities, and create meaningful memories on your solo cultural journey."
          tag="Cultural Adventures"
          tagIcon={Compass}
          buttons={[
            {
              text: "Explore Destinations",
              href: "destinations"
            },
            {
              text: "Plan Your Journey",
              href: "contact"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/6422200/pexels-photo-6422200.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Solo traveler exploring ancient cultural temple"
        />
      </div>
      
      <div id="about" data-section="about">
        <SplitAbout
          title="Why Choose Cultural Travel"
          description="Experience the world through authentic cultural immersion, connecting with local communities and discovering hidden traditions that create lasting memories."
          tag="Our Mission"
          tagIcon={Heart}
          bulletPoints={[
            {
              title: "Authentic Experiences",
              description: "Connect with local communities and participate in traditional activities",
              icon: Users
            },
            {
              title: "Expert Local Guides",
              description: "Learn from passionate locals who share their cultural heritage",
              icon: Star
            },
            {
              title: "Small Group Adventures",
              description: "Intimate experiences perfect for solo travelers seeking connections",
              icon: MapPin
            }
          ]}
          imageSrc="https://images.pexels.com/photos/1043564/pexels-photo-1043564.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Local cultural market experience"
          imagePosition="right"
        />
      </div>
      
      <div id="destinations" data-section="destinations">
        <FeatureCardTwo
          title="Cultural Destinations"
          description="Explore breathtaking destinations rich in history, tradition, and authentic cultural experiences perfect for solo travelers."
          tag="Popular Destinations"
          tagIcon={MapPin}
          features={[
            {
              title: "Ancient Temples & Heritage Sites",
              description: "Discover sacred spaces and historical landmarks with deep cultural significance and architectural beauty.",
              icon: Building,
              button: {
                text: "Learn More",
                href: "contact"
              }
            },
            {
              title: "Traditional Festivals & Celebrations",
              description: "Join local communities in colorful festivals, ceremonies, and cultural celebrations throughout the year.",
              icon: Calendar,
              button: {
                text: "View Dates",
                href: "contact"
              }
            },
            {
              title: "Artisan Workshops & Crafts",
              description: "Learn traditional skills from master craftspeople and create your own cultural artifacts to take home.",
              icon: Palette,
              button: {
                text: "Book Workshop",
                href: "contact"
              }
            }
          ]}
        />
      </div>
      
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="Solo Traveler Experiences"
          description="Hear from fellow solo travelers who discovered authentic cultural connections and unforgettable memories."
          tag="Testimonials"
          testimonials={[
            {
              id: "1",
              name: "Sarah Chen",
              role: "Digital Nomad & Travel Blogger",
              testimonial: "MVP Travels opened doors to authentic cultural experiences I never would have found on my own. The local guides became friends, and I learned traditional cooking techniques that I still use today.",
              imageSrc: "https://images.pexels.com/photos/7588115/pexels-photo-7588115.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of Sarah Chen"
            },
            {
              id: "2",
              name: "Marcus Rodriguez",
              role: "Freelance Photographer",
              testimonial: "As a solo male traveler, I was initially hesitant about cultural tours. MVP Travels created a safe, welcoming environment where I connected with locals and captured incredible authentic moments.",
              imageSrc: "https://images.pexels.com/photos/16591972/pexels-photo-16591972.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of Marcus Rodriguez"
            },
            {
              id: "3",
              name: "Emma Thompson",
              role: "Cultural Anthropologist",
              testimonial: "The depth of cultural immersion was extraordinary. From participating in traditional ceremonies to learning ancient crafts, every experience was meaningful and respectfully guided.",
              imageSrc: "https://images.pexels.com/photos/7009502/pexels-photo-7009502.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of Emma Thompson"
            },
            {
              id: "4",
              name: "David Kim",
              role: "Travel Writer",
              testimonial: "MVP Travels doesn't just show you destinations - they help you understand and connect with cultures. The experiences shaped my perspective and created lifelong memories.",
              imageSrc: "https://images.pexels.com/photos/27977839/pexels-photo-27977839.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of David Kim"
            }
          ]}
        />
      </div>
      
      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Start Your Cultural Journey"
          description="Ready to explore authentic cultural experiences? Share your travel dreams with us and we'll help create your perfect solo adventure."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
              required: true
            },
            {
              name: "destination",
              type: "text",
              placeholder: "Preferred Destination",
              required: false
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your cultural travel interests and what experiences you're seeking...",
            rows: 4,
            required: true
          }}
          buttonText="Plan My Journey"
        />
      </div>
      
      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Destinations",
              items: [
                {
                  label: "Cultural Sites",
                  href: "destinations"
                },
                {
                  label: "Festival Tours",
                  href: "destinations"
                },
                {
                  label: "Artisan Workshops",
                  href: "destinations"
                }
              ]
            },
            {
              title: "Experience",
              items: [
                {
                  label: "Solo Travel",
                  href: "about"
                },
                {
                  label: "Cultural Immersion",
                  href: "about"
                },
                {
                  label: "Local Guides",
                  href: "about"
                }
              ]
            },
            {
              title: "Support",
              items: [
                {
                  label: "Contact Us",
                  href: "contact"
                },
                {
                  label: "Travel Resources",
                  href: "contact"
                },
                {
                  label: "Testimonials",
                  href: "testimonials"
                }
              ]
            }
          ]}
          copyrightText="© 2025 MVP Travels | Creating authentic cultural connections"
        />
      </div>
    </ThemeProvider>
  );
}