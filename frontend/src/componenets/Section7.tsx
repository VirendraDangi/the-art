import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    img: "scroll1.png",
    text: `"Great to be able to explore a variety of international artists, and the clarity of pricing (including delivery and estimation of taxes etc) made it easy to find something in budget. I also found the online advisors very helpful and am so pleased with my purchase."`,
    name: "CHARLOTTE",
    artwork: "Garden Of Dream 9 Painting By Katia Solodka",
  },
  {
    img: "scroll2.png",
    text: `"Amazing quality and customer service! The entire experience was so smooth, and I’m thrilled with the artwork I received."`,
    name: "MICHAEL",
    artwork: "Still Life Study by Nina Patel",
  },
  {
    img: "scroll3.png",
    text: `"The best platform to find unique art. I’ve bought multiple pieces and every time it exceeds expectations."`,
    name: "AMELIA",
    artwork: "Serenity in Blue by David Young",
  },
  {
    img: "scroll4.png",
    text: `"I love that they make art collecting approachable for everyone. Highly recommended for first-time collectors!"`,
    name: "RAHUL",
    artwork: "Waves of Thought by Ananya Sharma",
  },
  {
    img: "scroll5.png",
    text: `"A wonderful experience from start to finish. The delivery was quick and packaging was perfect!"`,
    name: "SOPHIE",
    artwork: "Golden Bloom by Sarah Lin",
  },
];

const Section7 = () => {
  const [current, setCurrent] = useState(0);

  const handlePrev = () => {
    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <div className="bg-[#faf7f1] py-10 px-4 mt-20 text-center overflow-hidden">
      <h2 className="text-2xl font-semibold mb-10">
        Loved by Collectors Worldwide
      </h2>

 
      <div className="relative max-w-5xl mx-auto">
   
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${current * 100}%)`,
            }}
          >
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="min-w-full flex flex-col md:flex-row items-center justify-center gap-8 bg-white rounded-xl shadow-sm p-8"
              >
                {/* Image */}
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-60 h-80 object-cover bg-gray-100 rounded-md shadow-sm"
                />

                {/* Text */}
                <div className="text-left max-w-lg">
                  <p className="text-gray-800 text-lg leading-relaxed mb-4">
                    {item.text}
                  </p>
                  <h3 className="font-semibold text-gray-900">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">
                    {item.artwork}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

         <button
          onClick={handlePrev}
          className="absolute cursor-pointer left-0 md:-left-12 top-1/2 -translate-y-1/2 text-gray-700 hover:text-black z-10"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>

        <button
          onClick={handleNext}
          className="absolute cursor-pointer right-0 md:-right-12 top-1/2 -translate-y-1/2 text-gray-700 hover:text-black z-10"
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      </div>


      <div className="flex justify-center mt-6 space-x-2">
        {testimonials.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
              index === current
                ? "bg-gray-800 scale-110"
                : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Section7;
