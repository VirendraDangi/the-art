import { useState, useEffect } from "react";

import { useDispatch } from "react-redux"

import Navbar from "../componenets/Navbar";
import Section2 from "../componenets/Section2";
import Section3 from "../componenets/Section3";
import Section4 from "../componenets/Section4";
import Section5 from "../componenets/Section5";
import Section6 from "../componenets/Section6";
import Section7 from "../componenets/Section7";
import Footer from "../componenets/Footer";
import { useCurrentUser } from "../hook/CurrentUser";
import { loadUser } from "../slices/UserSlice";

// import { useAppSelector } from "../hook/hook";


const Home = () => {
 

      
  const {data} = useCurrentUser() 

    const dispatch = useDispatch()

useEffect(() => { 
 
  dispatch(loadUser(data))

}, [dispatch,data])

 console.log("user data",data);
 

  const slides = [
    {
      image: "/home.png",
      title: "Discover Original Works Of Artists.",
      subtitle:
        "Accumsan lacus vel facilisis volutpat est. Egestas dui id ornare arcu odio.",
      button: "View Collection",
    },
    {
      image: "/home1.png",
      title: "Connect With Creative Minds.",
      subtitle:
        "Vivamus at augue eget arcu dictum varius. Explore, create, and share your passion.",
      button: "Join the Community",
    },
    {
      image: "/home2.png",
      title: "Purchase Authentic Artwork.",
      subtitle:
        "Browse handpicked collections from emerging artists around the world.",
      button: "Shop Now",
    },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
   <div>
   <div className="relative w-full h-screen overflow-hidden">
  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out"
    style={{
      backgroundImage: `url(${slides[index].image})`,
    }}
  >
    <div className="absolute inset-0 bg-black/60" />
  </div>

  {/* Content */}
  <div className="relative h-full flex flex-col">
    
    {/* Navbar */}
    <Navbar />

    {/* Hero Text */}
    <div
      className="
        flex-1 flex flex-col justify-center text-white 
        px-6 md:pl-24 
        text-center md:text-left
      "
    >
      <h1
        className="
          text-3xl sm:text-4xl md:text-5xl font-bold mb-4 
          w-full md:w-1/2 leading-tight
        "
      >
        {slides[index].title}
      </h1>

      <p
        className="
          text-sm sm:text-base md:text-lg mb-8 text-gray-300 
          w-full md:w-1/2
        "
      >
        {slides[index].subtitle}
      </p>

      <div className="flex justify-center md:justify-start">
        <button
          className="
            px-6 py-3 border border-white rounded-full 
            hover:bg-white hover:text-black 
            transition
          "
        >
          {slides[index].button}
        </button>
      </div>
    </div>

  </div>
</div>

    <Section2/>

    <div>
      <Section3/>
    </div>
    <div>
      <Section4/>
    </div>
  <div>
    <Section5/>
  </div>
  <div>
    <Section6/>
  </div>
  <div>
    <Section7/>
  </div>
  <Footer/>
   </div>
  );
};

export default Home;