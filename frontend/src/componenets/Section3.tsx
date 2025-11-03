const Section3 = () => {
  const artworks = [
    {
      image: "/art1.png",
      title: "Find Your Art Style",
      link: "TAKE OUR QUIZ",
    },
    {
      image: "/art2.png",
      title: "Spruce Your Space",
      link: "ART FOR THE HOLIDAYS",
    },
    {
      image: "/art3.png",
      title: "Mark Life’s Moments",
      link: "CELEBRATE WITH ART",
    },
    {
      image: "/art4.png",
      title: "Make a Statement",
      link: "EXPLORE UNIQUE WORKS",
    },
  ];

  return (
    <section className="py-16 bg-white">
      {/* Section Title */}
      <h2 className="text-center text-4xl font-semibold mb-12 text-gray-900">
        Experience the Joy of Living with Original Art
      </h2>

      {/* Artwork Grid */}
      <div className="max-w-8xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
        {artworks.map((art, index) => (
          <div key={index} className="text-center group">
            <div className="overflow-hidden rounded-md shadow-md">
              <img
                src={art.image}
                alt={art.title}
                className="w-full h-[350px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-gray-900">
              {art.title}
            </h3>
            <a
              href="#"
              className="text-sm text-gray-800 underline underline-offset-4 hover:text-blue-600 transition-colors"
            >
              {art.link}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Section3;
