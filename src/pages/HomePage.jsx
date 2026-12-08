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
import { flavaMeatsVibesFeature } from "../data/eventMedia";

// Components
import RecipeOfTheWeek from "../components/RecipeOfTheWeek";
import PromoBanner from "../components/PromoBanner";

// Central dynamic media configuration
import {
  heroVideoHighlights,
  tradeShowFeaturedVideos,
  octoberGrillWarsGallery,
} from "../data/eventMedia";
import { grillWars12Feature } from "../data/eventMedia";

export default function HomePage() {
  useDocumentTitle("Home");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const grillWars12Slides = [
    {
      src: grillWars12Feature.featuredPhoto.src,
      alt: grillWars12Feature.featuredPhoto.alt,
      title: grillWars12Feature.featuredPhoto.title,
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

      {/* 3. Sub-Hero Section: Flava. Meats. Vibes (Dec 13th) */}
      <motion.section
        id="flava-meats-vibes"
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
              {flavaMeatsVibesFeature.badge}
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 tracking-tight mb-3">
              {flavaMeatsVibesFeature.title}
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              {flavaMeatsVibesFeature.subtitle}
            </p>
          </div>

          {/* Event Highlights Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto w-full text-left">
            <div className="bg-white/90 border border-deli-charcoal/15 rounded-xl p-4 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-deli-red block mb-1">
                Date & Venue
              </span>
              <p className="font-bold text-sm text-gray-900">
                Sat, Dec 13th • 11 AM – 8 PM
              </p>
              <p className="text-xs text-gray-600 mt-0.5">
                Kampala Rugby Grounds
              </p>
            </div>
            <div className="bg-white/90 border border-deli-charcoal/15 rounded-xl p-4 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-deli-red block mb-1">
                All You Can Eat
              </span>
              <p className="font-bold text-sm text-gray-900">
                10 Pitmasters • 5 Cuts & Sides
              </p>
              <p className="text-xs text-gray-600 mt-0.5">
                Pork, Beef, Goat, Chicken & Sides
              </p>
            </div>
            <div className="bg-white/90 border border-deli-charcoal/15 rounded-xl p-4 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-deli-red block mb-1">
                Music & Vibes
              </span>
              <p className="font-bold text-sm text-gray-900">
                DJs, Cajon & Live Acts
              </p>
              <p className="text-xs text-gray-600 mt-0.5">
                Almost Famous DJs & Cajon Music House
              </p>
            </div>
            <div className="bg-white/90 border border-deli-charcoal/15 rounded-xl p-4 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-widest text-deli-red block mb-1">
                Family Fun
              </span>
              <p className="font-bold text-sm text-gray-900">
                Kids 10 & Below — Free Entry
              </p>
              <p className="text-xs text-gray-600 mt-0.5">
                Bouncing castles, games & chaperones
              </p>
            </div>
          </div>

          {/* 3-Column Responsive Grid: Video (1), Featured Flyer (2), Large QR & Tickets Card (3) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto w-full items-stretch">
            {/* Column 1: Video Frame */}
            <VideoFrame
              src={flavaMeatsVibesFeature.video.src}
              poster={flavaMeatsVibesFeature.video.poster}
              title={flavaMeatsVibesFeature.video.title}
              subtitle={flavaMeatsVibesFeature.video.subtitle}
              aspectRatio="aspect-[9/16]"
              maxHeightClass="max-h-[540px]"
              objectFit="object-contain"
            />

            {/* Column 2: Featured Event Flyer */}
            <div
              onClick={() => {
                setLightboxIndex(0);
                setLightboxOpen(true);
              }}
              className="relative rounded-2xl overflow-hidden shadow-lg border border-deli-charcoal/20 bg-black aspect-[9/16] max-h-[540px] w-full flex flex-col justify-end group cursor-pointer"
              title="Click to view all 5 event flyers"
            >
              <img
                src={flavaMeatsVibesFeature.flyers[0].src}
                alt={flavaMeatsVibesFeature.flyers[0].alt}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
              <div className="relative p-5 text-white z-10 flex items-end justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-deli-gold font-bold block mb-1">
                    Official Flyer • 1 of 5
                  </span>
                  <h3 className="font-bold text-lg leading-snug">
                    {flavaMeatsVibesFeature.flyers[0].title}
                  </h3>
                  <p className="text-xs text-white/80 mt-1 font-sans">
                    {flavaMeatsVibesFeature.flyers[0].subtitle}
                  </p>
                </div>
                <span className="text-[9px] text-deli-gold font-sans uppercase tracking-wider font-bold shrink-0 flex items-center gap-1 bg-black/70 px-2.5 py-1.5 rounded-md border border-white/20 mb-1">
                  Enlarge
                </span>
              </div>
            </div>

            {/* Column 3: Large QR Code & Advance Tickets Card */}
            <div className="rounded-2xl border border-deli-charcoal/20 bg-white shadow-lg p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-deli-red bg-deli-red/10 px-3 py-1 rounded-full mb-2">
                  Advance Tickets Only
                </span>
                <h3 className="font-bold text-xl text-gray-900 leading-snug">
                  {flavaMeatsVibesFeature.qrCode.title}
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  Scan the QR code below with your phone camera or tap the
                  button to book directly on Quicket.
                </p>
              </div>

              {/* Enlarged Scannable QR Container */}
              <div
                onClick={() => {
                  setLightboxIndex(4);
                  setLightboxOpen(true);
                }}
                title="Click to enlarge QR poster"
                className="my-4 flex flex-col items-center justify-center bg-[#FAF7F2] border border-deli-charcoal/15 rounded-xl p-4 cursor-pointer hover:border-deli-red/40 transition-colors"
              >
                <img
                  src={flavaMeatsVibesFeature.qrCode.src}
                  alt={flavaMeatsVibesFeature.qrCode.alt}
                  className="w-64 h-64 sm:w-72 sm:h-72 object-contain rounded-xl bg-white p-2 border border-gray-200 shadow-xs"
                />
                <span className="text-xs font-mono font-semibold text-gray-800 mt-2.5 break-all text-center">
                  quicket.com/FLAVAMEATSVIBES
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                <a
                  href={flavaMeatsVibesFeature.ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center px-5 py-3 bg-deli-red text-white font-semibold rounded-lg shadow hover:bg-deli-red/90 transition-colors text-sm text-center"
                >
                  Get Tickets on Quicket →
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex(0);
                    setLightboxOpen(true);
                  }}
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 border border-gray-300 bg-gray-50 text-gray-800 font-medium rounded-lg hover:bg-gray-100 transition-colors text-xs cursor-pointer"
                >
                  View All 5 Event Flyers
                </button>
              </div>
            </div>
          </div>

          {/* CTAs: Gallery & Social Media */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-2">
            <Link
              to="/gallery#flava-meats-vibes"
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
        images={flavaMeatsVibesFeature.flyers}
        currentIndex={lightboxIndex}
        onNavigate={(idx) => setLightboxIndex(idx)}
        galleryTitle="Flava. Meats. Vibes"
      />

      <BackToTop />
    </div>
  );
}
