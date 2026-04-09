import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: 'WeBill365 transformed how we handle billing. Real-time tracking and virtual accounts saved us hours every week.',
    name: 'Sopheap Chheng',
    username: 'Finance Manager, MFI',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 2,
    quote: 'The KHQR integration is a game-changer. Our tenants can now pay rent by scanning a simple QR code.',
    name: 'Dara Keo',
    username: 'Property Manager',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 3,
    quote: 'We send over 500 bills a month via SMS and Telegram. WeBill365 handles it all seamlessly.',
    name: 'Chanthy Sok',
    username: 'CEO, EdTech Startup',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 4,
    quote: 'Setting up was quick, and the customer support team walked us through every step. Highly recommended!',
    name: 'Visal Prum',
    username: 'Operations Director',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 5,
    quote: 'The reporting dashboard gives us clear visibility into payments. No more chasing invoices manually.',
    name: 'Kunthea Meas',
    username: 'Accounting Lead',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
  },
];

const getVisibleCount = (width) => {
  if (width >= 1280) return 3;
  if (width >= 768) return 2;
  return 1;
};

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef(null);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const newWidth = window.innerWidth;
      setWindowWidth(newWidth);
      const newVisibleCount = getVisibleCount(newWidth);
      const maxIndex = testimonials.length - newVisibleCount;
      if (currentIndex > maxIndex) setCurrentIndex(Math.max(0, maxIndex));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [windowWidth, currentIndex]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    autoPlayRef.current = setInterval(() => {
      const visibleCount = getVisibleCount(windowWidth);
      const maxIndex = testimonials.length - visibleCount;
      setCurrentIndex((prev) => {
        if (prev >= maxIndex) { setDirection(-1); return prev - 1; }
        if (prev <= 0) { setDirection(1); return prev + 1; }
        return prev + direction;
      });
    }, 4000);
    return () => clearInterval(autoPlayRef.current);
  }, [isAutoPlaying, currentIndex, windowWidth, direction]);

  const visibleCount = getVisibleCount(windowWidth);
  const maxIndex = testimonials.length - visibleCount;
  const canGoNext = currentIndex < maxIndex;
  const canGoPrev = currentIndex > 0;

  const pauseAutoPlay = () => {
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const goNext = () => { if (canGoNext) { setDirection(1); setCurrentIndex((p) => Math.min(p + 1, maxIndex)); pauseAutoPlay(); } };
  const goPrev = () => { if (canGoPrev) { setDirection(-1); setCurrentIndex((p) => Math.max(p - 1, 0)); pauseAutoPlay(); } };

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -30 && canGoNext) goNext();
    else if (info.offset.x > 30 && canGoPrev) goPrev();
  };

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-surface-light to-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block py-1.5 px-4 rounded-full bg-primary-light text-primary font-medium text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-heading mt-4">
            Trusted by businesses across Cambodia
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent-blue mx-auto mt-5 rounded-full" />
        </motion.div>

        {/* YouTube Video */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-14 max-w-4xl mx-auto"
        >
          <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 border border-border">
            <iframe
              src="https://www.youtube.com/embed/k-mpqiNs9TY?modestbranding=1&rel=0&showinfo=0"
              title="WeBill365 Testimonial"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </motion.div>

        {/* Testimonial Slider */}
        <div>
          {/* Title row with nav buttons on the right */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-text-heading">What our clients say</h3>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={goPrev}
                disabled={!canGoPrev}
                className={`p-2 rounded-full transition-all cursor-pointer ${canGoPrev ? 'bg-white shadow-md hover:bg-surface-light text-primary' : 'bg-surface-light text-text-muted cursor-not-allowed'}`}
              >
                <ChevronLeft size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={goNext}
                disabled={!canGoNext}
                className={`p-2 rounded-full transition-all cursor-pointer ${canGoNext ? 'bg-white shadow-md hover:bg-surface-light text-primary' : 'bg-surface-light text-text-muted cursor-not-allowed'}`}
              >
                <ChevronRight size={18} />
              </motion.button>
            </div>
          </div>

          {/* Cards */}
          <div className="overflow-hidden">
            <motion.div
              className="flex"
              animate={{ x: `-${currentIndex * (100 / visibleCount)}%` }}
              transition={{ type: 'spring', stiffness: 70, damping: 20 }}
            >
              {testimonials.map((t) => (
                <motion.div
                  key={t.id}
                  className={`flex-shrink-0 p-2 ${visibleCount === 3 ? 'w-1/3' : visibleCount === 2 ? 'w-1/2' : 'w-full'}`}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={handleDragEnd}
                  whileHover={{ y: -4 }}
                  style={{ cursor: 'grab' }}
                >
                  <div className="relative overflow-hidden rounded-2xl p-6 h-full bg-white border border-border shadow-sm hover:shadow-lg hover:shadow-primary/5 transition-shadow">
                    <div className="absolute -top-3 -left-3 opacity-[0.07]">
                      <Quote size={56} className="text-primary" />
                    </div>
                    <div className="relative z-10 h-full flex flex-col">
                      <p className="text-text-body font-medium mb-6 leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <div className="mt-auto pt-4 border-t border-border-light">
                        <div className="flex items-center gap-3">
                          <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                          <div>
                            <h4 className="font-bold text-sm text-text-heading">{t.name}</h4>
                            <p className="text-text-muted text-xs">{t.username}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Dots */}
          <div className="flex justify-center mt-8 gap-2">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <motion.button
                key={i}
                onClick={() => { setCurrentIndex(i); pauseAutoPlay(); }}
                whileHover={{ scale: 1.3 }}
                className="relative focus:outline-none cursor-pointer"
              >
                <motion.div
                  className={`w-2 h-2 rounded-full transition-colors ${i === currentIndex ? 'bg-primary' : 'bg-border'}`}
                  animate={{ scale: i === currentIndex ? [1, 1.2, 1] : 1 }}
                  transition={{ duration: 1.5, repeat: i === currentIndex ? Infinity : 0 }}
                />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
