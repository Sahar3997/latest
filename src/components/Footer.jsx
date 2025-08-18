import { FeedBacks } from "./data.jsx";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { FaStar, FaRegStar } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import Slider from "react-slick";
import { useRef } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Footer() {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3, 
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,  
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 740,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const scrollLeft = () => sliderRef.current.slickPrev();
  const scrollRight = () => sliderRef.current.slickNext();

  return (
    <div className="lg:ml-[100px] mx-8  lg:mr-[100px] mb-20  pb-10">
      {/* Title + arrows */}
      <div className="flex justify-between items-end mb-5">
        <h1 className="font-bold text-black text-m lg:text-xl">OUR HAPPY CUSTOMERS</h1>
        <div className="flex">
          <FaArrowLeft onClick={scrollLeft} className="mr-5 cursor-pointer" size={20} />
          <FaArrowRight onClick={scrollRight} className="cursor-pointer" size={20} />
        </div>
      </div>

      {/* Cards slider */}
      <Slider ref={sliderRef} {...settings}>
        {FeedBacks.map((f, index) => (
          <div key={f.id} className={`${index !== FeedBacks.length - 1 ? "mr-5" : ""}`}>
            <Card className=" h-[240px] rounded-md  p-4 w-[370px] pr-6 pl-6">
              <CardHeader >
                <CardTitle>
                  {Array.from({ length: 5 }, (_, i) =>
                    i < f.rating ? (
                      <FaStar key={i} className="text-yellow-400 inline-block mr-1" />
                    ) : (
                      <FaRegStar key={i} className="text-yellow-400 inline-block mr-1" />
                    )
                  )}
                </CardTitle>
                <CardDescription className="font-bold text-black ">
                  {f.name} <MdVerified className="text-green-600 inline-block" />
                </CardDescription>
              </CardHeader>
              <CardContent className="!text-black/60 text-s mt-3">{f.desc}</CardContent>
            </Card>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default Footer;
