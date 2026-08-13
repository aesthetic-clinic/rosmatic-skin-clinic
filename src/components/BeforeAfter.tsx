"use client";

import { useRef, useState } from "react";

interface ComparisonItem {
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
}

const comparisons: ComparisonItem[] = [
  {
    title: "Hydrafacial",
    description: "Visible glow, deep hydration, and clearer skin after just one session",
    beforeImage: "/assets/hydrafacial-before.png",
    afterImage: "/assets/hydrafacial-after.png",
  },
  {
    title: "Lip Filler",
    description: "Fuller, naturally shaped lips with precise volume enhancement",
    beforeImage: "/assets/lip-filler-before.png",
    afterImage: "/assets/lip-filler-after.png",
  },
  {
    title: "Microneedling",
    description: "Reduced acne scars, smoother texture, and rejuvenated skin",
    beforeImage: "/assets/microneedling-before.png",
    afterImage: "/assets/microneedling-after.png",
  },
];

function ComparisonSlider({ item }: { item: ComparisonItem }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current || !isDragging.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-peach-100 hover:shadow-xl transition-shadow duration-300">
      <div
        ref={containerRef}
        className="relative h-80 sm:h-96 cursor-ew-resize select-none"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
        onTouchMove={handleTouchMove}
      >
        {/* After Image (background - full) */}
        <div className="absolute inset-0">
          <img
            src={item.afterImage}
            alt={`${item.title} - After`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Before Image (overlay with clip) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={item.beforeImage}
            alt={`${item.title} - Before`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Slider Handle */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white z-10 shadow-lg"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full border-3 border-peach-500 shadow-lg flex items-center justify-center">
            <i className="fas fa-arrows-alt-h text-peach-500 text-sm"></i>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-white">
          Before
        </div>
        <div className="absolute top-4 right-4 bg-gradient-to-r from-peach-400 to-pink-400 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-white">
          After
        </div>
      </div>

      {/* Description */}
      <div className="p-6">
        <h3 className="font-[var(--font-playfair)] text-lg font-bold text-gray-900 mb-1">
          {item.title}
        </h3>
        <p className="text-gray-600 text-sm">{item.description}</p>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  return (
    <section id="before-after" className="py-20 bg-peach-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-peach-500 font-medium uppercase tracking-wider mb-2">
            Real Results
          </p>
          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Before & After
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Drag the slider to see the amazing transformations our patients have
            experienced.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {comparisons.map((item, index) => (
            <ComparisonSlider key={index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
