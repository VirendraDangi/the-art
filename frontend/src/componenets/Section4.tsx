import { Globe, Smile, Star, TrendingUp } from "lucide-react";

const Section4 = () => {
  const features = [
    {
      icon: <Globe className="w-8 h-8 mx-auto text-gray-700" />,
      title: "Global Selection",
      desc: "Explore a worldwide selection of original artwork for sale by thousands of artists.",
    },
    {
      icon: <Smile className="w-8 h-8 mx-auto text-gray-700" />,
      title: "Satisfaction Guaranteed",
      desc: "Our 14-day satisfaction guarantee allows you to buy with confidence.",
    },
    {
      icon: <Star className="w-8 h-8 mx-auto text-gray-700" />,
      title: "Thousands of 5-Star Reviews",
      desc: "We deliver world-class customer service to all of our art buyers.",
    },
    {
      icon: <TrendingUp className="w-8 h-8 mx-auto text-gray-700" />,
      title: "Support Emerging Artists",
      desc: "We pay our artists more on every sale than other galleries.",
    },
  ];

  return (
    <section className="bg-gray-50 py-20">
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-14 px-4">
        <h2 className="text-3xl font-semibold mb-4 text-gray-900">
          Why Shop On THE Art?
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Saatchi Art is the best place to buy artwork online with confidence.
          Discover{" "}
          <a href="#" className="text-blue-600 underline underline-offset-2">
            original paintings
          </a>
          ,{" "}
          <a href="#" className="text-blue-600 underline underline-offset-2">
            fine art photography
          </a>
          ,{" "}
          <a href="#" className="text-blue-600 underline underline-offset-2">
            sculpture
          </a>{" "}
          and more from the world's largest selection of original art.
        </p>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-lg shadow-sm text-center hover:shadow-md transition-shadow duration-300"
          >
            <div className="mb-4">{item.icon}</div>
            <h3 className="font-semibold text-gray-900 text-lg mb-2">
              {item.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Section4;
