import React from 'react';

// Star Rating Component
const StarRating = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const stars = [];

  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      // Full Star (Yellow/Orange)
      stars.push(
        <svg key={i} className="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 24 24">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      );
    } else {
      // Empty Star (Gray)
      stars.push(
        <svg key={i} className="w-5 h-5 text-gray-400 fill-current" viewBox="0 0 24 24">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      );
    }
  }
  return <div className="flex items-center space-x-0.5">{stars}</div>;
};

// Testimonial Data Array
const testimonials = [
  {
    name: "Alex Ramirez",
    title: "Commercial Contractor, Tiling Pro",
    review: "We used the 'MaxiFlex Pro' on a large-format porcelain job, and the performance was flawless. Zero slump, incredible shear strength, and the extended open time was a lifesaver. This adhesive is a game-changer for high-traffic commercial spaces. Absolute reliability.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    title: "Home Renovation DIYer",
    review: "As a first-time tiler, I was worried about the bathroom walls, but the 'EasyMix' adhesive was incredibly simple to work with. It was creamy, held the tiles perfectly without slipping, and cured fast. The waterproofing is just the reassurance I needed. Highly recommend!",
    rating: 4.8,
  },
  {
    name: "John Miller",
    title: "Flooring Specialist",
    review: "The crack isolation property of your specialized adhesive saved us a lot of headache on a tricky concrete slab. After a year, not a single tile has moved or cracked. We've switched all our exterior patio and balcony projects to your brand.",
    rating: 5,
  },
];

// Main Testimonial Component
const TestimonialSection = () => {
  return (
    <section className="py-16 bg-gray-50 sm:py-24">
      <div className="container px-6 mx-auto lg:px-8">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-sm font-semibold tracking-wider uppercase text-blue-600">
            Trusted by Professionals
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            What Our Customers Say
          </p>
        </div>

        {/* Testimonial Grid */}
        <div className="grid max-w-7xl mx-auto mt-12 gap-8 lg:grid-cols-3">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="flex flex-col p-8 bg-white shadow-xl rounded-xl border border-gray-200 hover:shadow-2xl transition duration-300"
            >
              {/* Star Rating */}
              <div className="mb-4">
                <StarRating rating={t.rating} />
              </div>
              
              {/* Review Text */}
              <blockquote className="flex-grow text-lg font-medium text-gray-700">
                <p className="leading-relaxed">
                  "**{t.review}**"
                </p>
              </blockquote>

              {/* Customer Info */}
              <div className="mt-6 pt-4 border-t border-gray-100">
                <p className="text-lg font-semibold text-gray-900">{t.name}</p>
                <p className="text-sm text-blue-600">{t.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;