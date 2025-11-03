const Section2 = () => {
  const posters = [
    {
      image: "/poster1.png",
      title: "Modern Abstract Collection",
      subtitle: "Discover creative masterpieces by emerging artists.",
      button: "Explore Now",
    },
    {
      image: "/poster2.png",
      title: "Classic Art Reimagined",
      subtitle: "Timeless pieces blended with modern aesthetics.",
      button: "View Gallery",
    },
  ];

  return (
  <div className="flex flex-wrap justify-center gap-8 p-6 sm:p-10 bg-[#f8f8f8]">
  {posters.map((item, index) => (
    <div
      key={index}
      className="
        relative w-full 
        sm:max-w-[480px] 
        md:max-w-[600px] 
        lg:max-w-[700px] 
        h-[220px] sm:h-[260px] md:h-[300px] lg:h-[350px]
        rounded-2xl overflow-hidden shadow-lg group
      "
      style={{
        backgroundImage: `url(${item.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-all duration-500"></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 md:p-8 text-white z-10">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-1">
          {item.title}
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-gray-200 mb-3">
          {item.subtitle}
        </p>

        <button
          className="
            w-fit px-4 sm:px-6 py-2 border border-white rounded-full 
            text-xs sm:text-sm 
            hover:bg-white hover:text-black 
            transition-all duration-300 
            transform hover:scale-105
          "
        >
          {item.button}
        </button>
      </div>
    </div>
  ))}
</div>

  );
};

export default Section2;
