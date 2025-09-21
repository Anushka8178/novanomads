import React from 'react';

const cardsData = [
  {
    image: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200',
    name: 'Briar Martin',
    handle: '@neilstellar',
    review: 'Career Guru helped me turn confusion into clarity—now I am confidently pursuing the career I once only dreamed of',
    date: 'April 20, 2025'
  },
  {
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200',
    name: 'Avery Johnson',
    handle: '@averywrites',
    review:'Thanks to Career Guru, I landed my first internship with a clear roadmap and real support every step of the way',
    date: 'May 10, 2025'
  },
  {
    image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60',
    name: 'Jordan Lee',
    handle: '@jordantalks',
    review:'The personalized guidance I received from Career Guru made all the difference—it is like having a mentor in your pocket',
    date: 'June 5, 2025'
  },
  {
    image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60',
    name: 'Avery Johnson',
    handle: '@averywrites',
    review:'"With Career Guru, I finally understood what employers look for—and built the confidence to showcase my skills where it matters',
    date: 'May 10, 2025'
  },
];

const styles = {
  '@keyframes marqueeScroll': {
    '0%': { transform: 'translateX(0%)' },
    '100%': { transform: 'translateX(-50%)' },
  },
};

const ReviewCard = ({ image, name, handle,review }) => (
  <div className="p-4 rounded-lg mx-4 shadow hover:shadow-lg transition-all duration-200 w-72 shrink-0 bg-white">
    <div className="flex gap-2">
      <img className="size-11 rounded-full" src={image} alt="User" />
      <div className="flex flex-col">
        <div className="flex items-center gap-1">
          <p>{name}</p>
          <svg className="mt-0.5" width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              fill="#2196F3"
              d="M4.555.72c...z"
            />
          </svg>
        </div>
        <span className="text-xs text-slate-500">{handle}</span>
      </div>
    </div>
    <p className="text-sm pt-4 text-gray-800">
      {review}
    </p>
  </div>
);

const MarqueeRow = ({ reverse }) => {
  const cards = [...cardsData, ...cardsData];
  return (
    <div className="marquee-row w-full mx-auto max-w-5xl overflow-hidden relative">
      <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent"></div>
      <div
        className={`flex transform-gpu min-w-[200%] pt-10 pb-5 ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {cards.map((card, index) => (
          <ReviewCard key={index} {...card} />
        ))}
      </div>
      <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent"></div>
    </div>
  );
};

const Reviews = () => {
  return (
    <div className="mt-16">
      <style>
        {`
          @keyframes marqueeScroll {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }

          .animate-marquee {
            animation: marqueeScroll 25s linear infinite;
          }

          .animate-marquee-reverse {
            animation: marqueeScroll 25s linear infinite reverse;
          }
        `}
      </style>
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">What our users say</h2>
      <MarqueeRow reverse={false} />
      <MarqueeRow reverse={true} />
    </div>
  );
};

export default Reviews;
