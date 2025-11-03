

const Section6 = () => {
  return (
    <div className="px-10 mt-36">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-semibold">Art Collecting Made Simple</h2>
        <a
          href="#"
          className="text-sm font-medium text-gray-600 hover:text-black border-b border-gray-400"
        >
          VIEW ALL
        </a>
      </div>

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left large image */}
        <div className="col-span-2">
          <img
            src="artCollector1.png"
            alt="How to Buy Art You Love"
            className="w-full h-[480px] object-cover rounded-lg"
          />
          <h3 className="mt-4 text-lg font-medium">How to Buy Art You Love</h3>
          <a
            href="#"
            className="text-sm mt-1 inline-block text-gray-600 hover:text-black border-b border-gray-400"
          >
            VIEW MORE
          </a>
        </div>

   
        <div className="flex flex-col justify-between space-y-6">
          {/* Top card */}
          <div>
            <img
              src="artCollector2.png"
              alt="Collector Stories"
              className="w-full h-[230px] object-cover rounded-lg"
            />
            <h3 className="mt-3 text-lg font-medium">Collector Stories</h3>
            <a
              href="#"
              className="text-sm mt-1 inline-block text-gray-600 hover:text-black border-b border-gray-400"
            >
              LEARN MORE
            </a>
          </div>

          {/* Bottom card */}
          <div>
            <img
              src="artCollector3.png"
              alt="A Beginner’s Guide to Collecting Paintings"
              className="w-full h-[230px] object-cover rounded-lg"
            />
            <h3 className="mt-3 text-lg font-medium">
              A Beginner’s Guide to Collecting Paintings
            </h3>
            <a
              href="#"
              className="text-sm mt-1 inline-block text-gray-600 hover:text-black border-b border-gray-400"
            >
              GET STARTED
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section6;
