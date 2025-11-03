import { useEffect, useRef } from "react";

const curatorPicks = [
  { src: "curatorPick1.png", title: "Best Of 2025" },
  { src: "curatorPick2.png", title: "Arresting Abstracts" },
  { src: "curatorPick3.png", title: "Featured Sculptures" },
  { src: "curatorPick4.png", title: "Powerful Portraits" },
  { src: "curatorPick5.png", title: "Vibrant Visions" },
];

const Section5 = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let scrollPosition = 0;
    const scrollSpeed = 0.5;
    let animationFrame:number ;

    const scroll = () => {
      scrollPosition += scrollSpeed;
      if (scrollPosition >= container.scrollWidth / 2) {
        scrollPosition = 0; 
      }
      container.scrollLeft = scrollPosition;
      animationFrame = requestAnimationFrame(scroll);
    };

    animationFrame = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <div className="my-12 px-8">
      <h2 className="text-3xl font-semibold mb-6">Curator Picks</h2>

      <div
        ref={scrollRef}
        className="flex overflow-x-hidden space-x-8 cursor-grab"
      >
       
        {[...curatorPicks, ...curatorPicks].map((item, index) => (
          <div key={index} className="flex-shrink-0 w-72">
            <div className="overflow-hidden rounded-2xl shadow-sm">
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-64 object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <h3 className="text-lg font-medium mt-3">{item.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Section5;
