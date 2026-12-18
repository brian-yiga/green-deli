import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HeroSection from "../components/HeroSection";
import CategoryTile from "../components/CategoryTile";
import VideoFrame from "../components/VideoFrame";
import ImageLightboxModal from "../components/ImageLightboxModal";
import useDocumentTitle from "../hooks/useDocumentTitle";
import PromotionsSection from "../components/promotionsSection";
import BackToTop from "../components/BackToTop";
import RecipeOfTheWeek from "../components/RecipeOfTheWeek";
import PromoBanner from "../components/PromoBanner";

// Central dynamic media configuration
import {
  heroVideoHighlights,
  grillWars13Feature,
} from "../data/eventMedia";

export default function HomePage() {
  useDocumentTitle("Home");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const grillWars13Slides = [
    {
      src: grillWars13Feature.featuredPhoto.src,
      alt: grillWars13Feature.featuredPhoto.alt,
      title: grillWars13Feature.featuredPhoto.title,
    },
  ];

  return (
    <div className="flex flex-col gap-0 overflow-hidden">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Top 3 Video Showcase Cards (Right below Hero) */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="border-t border-deli-red/15 py-10 px-4 max-w-7xl mx-auto w-full"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {heroVideoHighlights.map((cat) => (
            <CategoryTile
              key={cat.id || cat.title}
              title={cat.title}
              itemCount={cat.count}
              video={cat.video}
              image={cat.img}
              link={cat.link}
            />
          ))}
        </div>
      </motion.section>

      {/* 3. Sub-Hero Section: Upcoming Event — Grill Wars Edition XIII */}
      <motion.section
        id="grill-wars-feature"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="border-t border-deli-red/15 py-12 px-4 bg-gradient-to-r from-amber-500/10 via-red-500/5 to-amber-500/10"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block bg-deli-red/10 text-deli-red text-xs font-semibold uppercase tracking-wider px-3.5 py-1 rounded-full mb-3 border border-deli-red/20">
              {grillWars13Feature.badge}
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 tracking-tight mb-3">
              {grillWars13Feature.title}
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              {grillWars13Feature.subtitle}
            </p>
          </div>

          {/* Event Highlights Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto w-full text-left">
            <div className="bg-white/90 border border-deli-charcoal/15 rounded-xl p-4 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-deli-red block mb-1">
                Date & Time
              </span>
              <p className="font-bold text-sm text-gray-900">
                Sat, December 19th • 2:00 PM
              </p>
              <p className="text-xs text-gray-600 mt-0.5">
                Happening Tomorrow
              </p>
            </div>
            <div className="bg-white/90 border border-deli-charcoal/15 rounded-xl p-4 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-deli-red block mb-1">
                Venue
              </span>
              <p className="font-bold text-sm text-gray-900">
                Shisa Nyama Village
              </p>
              <p className="text-xs text-gray-600 mt-0.5">
                Bugolobi, Kampala
              </p>
            </div>
            <div className="bg-white/90 border border-deli-charcoal/15 rounded-xl p-4 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-deli-red block mb-1">
                Main Grill Battle
              </span>
              <p className="font-bold text-sm text-gray-900">
                Kasuku vs. Nalongo Lewis
              </p>
              <p className="text-xs text-gray-600 mt-0.5">
                Marinate Like a Pro with Green Deli
              </p>
            </div>
          </div>

          {/* 2-Column Responsive Grid: Featured Poster (Left) & Video Frame (Right) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full items-center">
            {/* Column 1: Featured Event Poster Card */}
            <div
              onClick={() => {
                setLightboxIndex(0);
                setLightboxOpen(true);
              }}
              className="relative rounded-none overflow-hidden shadow-lg border border-deli-charcoal/20 bg-black aspect-[9/16] max-h-[500px] w-full flex flex-col justify-end group cursor-pointer"
              title="Click to view larger image"
            >
              <img
                src={grillWars13Feature.featuredPhoto.src}
                alt={grillWars13Feature.featuredPhoto.alt}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              <div className="relative p-5 text-white z-10 flex items-end justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-deli-gold font-bold block mb-1">
                    Edition XIII Poster
                  </span>
                  <h3 className="font-bold text-lg leading-snug">
                    {grillWars13Feature.featuredPhoto.title}
                  </h3>
                  <p className="text-xs text-white/80 mt-1 font-sans">
                    {grillWars13Feature.featuredPhoto.subtitle}
                  </p>
                </div>
                <span className="text-[9px] text-deli-gold font-sans uppercase tracking-wider font-bold shrink-0 flex items-center gap-1 bg-black/60 px-2 py-1 border border-white/20 mb-1">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                  </svg>
                  Enlarge
                </span>
              </div>
            </div>

            {/* Column 2: Video Frame */}
            <VideoFrame
              src={grillWars13Feature.video.src}
              poster={grillWars13Feature.video.poster}
              title={grillWars13Feature.video.title}
              subtitle={grillWars13Feature.video.subtitle}
              aspectRatio="aspect-[9/16]"
              maxHeightClass="max-h-[500px]"
              objectFit="object-contain"
            />
          </div>

          {/* CTAs: Gallery & Social Media */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-2">
            <Link
              to="/gallery"
              className="inline-flex items-center justify-center px-6 py-3 bg-deli-red text-white font-medium rounded-lg shadow hover:bg-deli-red/90 transition-colors text-sm text-center"
            >
              Explore Event Gallery →
            </Link>
            <a
              href="https://www.tiktok.com/@Greendeli256"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 border border-gray-300 bg-white text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors text-sm text-center shadow-sm"
            >
              TikTok Updates
            </a>
            <a
              href="https://www.instagram.com/greendelispices?igsi=MXhjZTlkNmZ3N3Y4ag=="
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 border border-gray-300 bg-white text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors text-sm text-center shadow-sm"
            >
              Instagram Updates
            </a>
          </div>
        </div>
      </motion.section>

      {/* 4. Recipe of the Week Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="border-t border-deli-red/15 py-10"
      >
        <RecipeOfTheWeek />
      </motion.div>

      {/* 5. Bulk & Wholesale Promo Banner */}
      <div className="border-t border-deli-red/15 py-6">
        <PromoBanner />
      </div>

      {/* 6. Best Sellers / Promotions */}
      <div className="border-t border-deli-red/15 py-10">
        <PromotionsSection />
      </div>

      {/* Interactive Lightbox Modal for Photo Viewing */}
      <ImageLightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={grillWars13Slides}
        currentIndex={lightboxIndex}
        onNavigate={(idx) => setLightboxIndex(idx)}
        galleryTitle="Grill Wars Edition XIII"
      />

      <BackToTop />
    </div>
  );
}
