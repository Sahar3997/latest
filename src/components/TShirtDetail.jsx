import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./ui/accordion"
 
import { cards } from "./data.jsx";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import EndOfThePage from "./EndOfThePage";
import { useState } from "react";
import { GiSettingsKnobs } from "react-icons/gi";
import { MdCheck, MdVerified, MdEmail } from "react-icons/md";
import { FiMoreHorizontal } from "react-icons/fi";
import ProductItem from "./ProductItem.jsx";
import { clothes } from "./data.jsx";

function TShirtDetail() {
  const [quantity, setQuantity] = useState(1);
  const [showFAQs, setShowFAQs] = useState(false);

  const Colors = [
    { name: "Brown", code: "#4F4631" },
    { name: "Green", code: "#314F4A" },
    { name: "Blue", code: "#31344F" },
  ];

  const updateQuantity = (value) => {
    const newQuantity = quantity + value;
    if (newQuantity > 0 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const images = [
    "../../public/assets/new.png",
    "../../public/assets/back.png",
    "../../public/assets/front.png",
  ];

  const [mainImage, setMainImage] = useState("../../public/assets/big.png");

  const Sizes = [
    { size: "Small", class: "w-[86px] h-[46px]" },
    { size: "Medium", class: "w-[105px] h-[46px]" },
    { size: "Large", class: "w-[89px] h-[46px]" },
    { size: "X-Large", class: "w-[104px] h-[46px]" },
  ];

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, SetSelectedSize] = useState("");

  // تعديل Add To Cart
  const print = () => {
    const product = {
      name: "ONE LIFE GRAPHIC T-SHIRT",
      rating: 4.5,
      price: 260,
      color: selectedColor,
      size: selectedSize,
      quantity: quantity,
    };

    console.log("you added:", product);

    // جلب البيانات القديمة من localStorage
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    // إضافة المنتج الجديد
    existingCart.push(product);

    // حفظ التحديث بالـ localStorage
    localStorage.setItem("cart", JSON.stringify(existingCart));
  };

  return (
    <div className="" id='deatel'>
      <div className="flex items-center text-sm space-x-1 ml-[55px] mt-3">
        <span className="text-black/60 hover:cursor-pointer">Home</span>
        <span className="text-black/60 hover:cursor-pointer">&gt;</span>
        <span className="text-black/60 hover:cursor-pointer">Shop</span>
        <span className="text-black/60 hover:cursor-pointer">&gt;</span>
        <span className="text-black/60 hover:cursor-pointer">Men</span>
        <span className="text-black/60 hover:cursor-pointer">&gt;</span>
        <span className="text-black font-medium">T-shirts</span>
      </div>

      {/* images+details */}
      <div className="grid grid-cols-2 mr-[55px] ml-[55px] mt-9">
        {/* images */}
        <div className="flex flex-row gap-6">
          <div className="flex flex-col gap-4">
            {images.map((img, index) => (
              <Card
                key={index}
                className="w-[152px] h-[167px] rounded-md ml-g  hover:cursor-pointer"
              >
                <img
                  className=""
                  src={img}
                  onClick={() => {
                    setMainImage(img);
                  }}
                />
              </Card>
            ))}
          </div>
          <div>
            <Card className="w-[444px] h-[530px] rounded-md  hover:cursor-pointer">
              <img className="w-full h-full" src={mainImage} />
            </Card>
          </div>
        </div>
        {/* ==========images */}

        {/* details */}
        <div className="ml-20">
          <p className="font-bold text-m text-nowrap">
            ONE LIFE GRAPHIC T-SHIRT
          </p>

          {/* Rating*/}
          <div className="flex items-center mt-1">
            <FaStar className="text-yellow-400 mr-1" />
            <FaStar className="text-yellow-400 mr-1" />
            <FaStar className="text-yellow-400 mr-1" />
            <FaStar className="text-yellow-400 mr-1" />
            <FaStarHalfAlt className="text-yellow-400 mr-1" />
            <span className="ml-2 text-sm text-black">
              4.5/<span className="  text-gray-600">5</span>
            </span>
          </div>
          {/*======== Rating */}

          {/* price */}
          <div className="flex items-center space-x-4 mt-2">
            <p className="text-black font-bold text-md">$260</p>
            <span className="text-sm line-through  text-gray-400 text-md">
              $300
            </span>
            <span className="text-sm bg-red-100 text-red-600 rounded-2xl px-2">
              40%
            </span>
          </div>
          {/* =====price */}

          <div>
            <p className="font-soft text-s text-black/60 leading-[22px]">
              This graphic t-shirt which is perfect for any occasion. Crafted
              from a soft and breathable fabric, it offers superior comfort and
              style.
            </p>
          </div>
          <hr className="mt-4 border-t border-black/10" />

          {/* color */}
          <div className="pt-4 border-t border-gray-200">
            <p className=" mt-2 mb-4 font-soft text-s text-black/60 leading-[22px]">
              Select Color
            </p>
            <div className="flex flex-wrap gap-3">
              {Colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`w-10 h-10 rounded-full shadow-md transition-all duration-200 flex items-center justify-center
                    ${
                      selectedColor === color.name
                        ? "ring-2 ring-offset-2 ring-blue-500 scale-110"
                        : "hover:scale-105"
                    }
                    ${color.stock === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
                  style={{ backgroundColor: color.code }}
                  title={color.name}
                  disabled={color.stock === 0}
                >
                  {selectedColor === color.name && (
                    <MdCheck className="text-white text-lg absolute" />
                  )}
                </button>
              ))}
            </div>
          </div>
          {/*======== color */}

          {/* size */}
          <div>
            <p className=" mt-3 mb-4 font-soft text-s text-black/60 leading-[22px]">
              Choose Size
            </p>
            <div className="flex gap-4 mt-3">
              {Sizes.map((s) => (
                <Button
                  key={s.size}
                  onClick={() => SetSelectedSize(s.size)}
                  className={`${s.class} rounded-lg ${
                    selectedSize === s.size ? "border-2 border-red-100" : ""
                  }`}
                  variant="outline"
                >
                  {s.size}
                </Button>
              ))}
            </div>
          </div>
          {/* ============size */}

          <hr className="mt-4 border-t border-black/10" />

          {/* Quantity */}
          <div className="flex mt-4 gap-4 ">
            <div className="pt-4  border-t border-gray-200">
              <div className="flex  items-center gap-4">
                <div className="w-[170px] h-[52px] flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <div
                    onClick={() => updateQuantity(-1)}
                    className="px-3 pl-9 py-2  cursor-pointer "
                  >
                    -
                  </div>
                  <span className="px-4 py-2 text-center font-medium w-12">
                    {quantity}
                  </span>
                  <div
                    onClick={() => updateQuantity(1)}
                    className="px-3 py-2 cursor-pointer "
                  >
                    +
                  </div>
                </div>
              </div>
            </div>
            <Button
              className="w-[400px] h-[52px] rounded-lg bg-black text-white mt-4 "
              variant="outline"
              onClick={() => print()}
            >
              Add To Cart
            </Button>
          </div>
          {/* ============Quantity */}
        </div>
        {/*======= details */}
      </div>

      {/* باقي الكود نفسه زي ما هو عندك */}
      {/* line */}
      <div className="ml-[55px] mr-[55px] grid grid-cols-3 gap-4 mt-10">
        <a className=" mt-3 w-full" href="#deatel">
          <p className="font-soft text-med text-black/60  text-center">
            Product Details
          </p>
          <hr className="mt-3 w-full border-t-2 border-black/10" />
        </a>
        <a className=" mt-3 w-full" href="#reating">
          <p className="font-m text-med text-black text-center">
            Rating & Reviews
          </p>
          <hr className="mt-3 w-full border-t-2 border-black" />
        </a>
        <button
          onClick={() => setShowFAQs(!showFAQs)}
          className=" bg-white  w-full hover:border-white focus:outline-none "
        >
          <p className="font-soft text-med text-black/60 text-center">FAQs</p>
          <hr className="mt-3 w-full border-t-2 border-black/10" />
        </button>
      </div>

      {/* FAQs */}
      <div id="faqs" className="mt-10">
        {showFAQs && (
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>
                What payment methods do you accept?
              </AccordionTrigger>
              <AccordionContent>
                We accept credit cards, PayPal, and cash on delivery in some
                areas.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>
                How long does shipping take?
              </AccordionTrigger>
              <AccordionContent>
                Shipping usually takes 3-7 business days depending on your
                location.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>Can I return products?</AccordionTrigger>
              <AccordionContent>
                Yes, you can return products within 14 days of receipt as long
                as they are in their original condition.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}
      </div>

      {/* Reviews */}
      <div className="mr-[55px] ml-[55px]" id="reating">
        <div className=" mt-4 flex flex-row justify-between ">
          <div className="flex ">
            <p className="font-satoshi normal font-bold text-small text-nowrap ">
              All Reviews
            </p>
            <span className="text-black/60 font-satoshi font-soft text-s mt-2 ml-1 ">
              (451)
            </span>
          </div>
          <div className="flex flex-row justify-between">
            <div className="w-[48px] mr-4 h-[48px] rounded-lg bg-grayy text-black text-sm border border-gray-300 cursor-pointer flex items-center justify-center">
              <GiSettingsKnobs size={20} />
            </div>
            <select className="w-[120px] h-[48px] font-satoshi mr-4 rounded-lg bg-grayy text-black px-3 text-sm border border-gray-300 cursor-pointer">
              <option>Latest</option>
              <option>Current</option>
              <option>Newest</option>
            </select>

            <button className="bg-black text-white font-satoshi w-[166px] h-[48px] rounded-lg ">
              Write a Review
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Cards */}
      <div className="grid grid-cols-2 gap-5 mx-[55px] mt-6">
        {cards.map((f) => (
          <Card
            key={f.id}
            className="w-[610px] h-[241.5789794921875px] p-8 rounded-md transform transition-transform duration-300 hover:-translate-y-3"
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-between mt-[-9px]">
                <div className="flex items-center">
                  {Array.from({ length: 5 }, (_, i) => {
                    if (i + 1 <= Math.floor(f.rating)) {
                      return (
                        <FaStar
                          key={i}
                          className="text-yellow-400 inline-block mr-1"
                        />
                      );
                    } else if (i + 0.5 <= f.rating) {
                      return (
                        <FaStarHalfAlt
                          key={i}
                          className="text-yellow-400 inline-block mr-1"
                        />
                      );
                    } else {
                      return (
                        <FaRegStar
                          key={i}
                          className="text-yellow-400 inline-block mr-1"
                        />
                      );
                    }
                  })}
                </div>
                <FiMoreHorizontal className="text-gray-400 cursor-pointer" />
              </CardTitle>
              <CardDescription className="font-bold text-black">
                {f.name} <MdVerified className="text-green-600 inline-block" />
              </CardDescription>
              <CardContent className="!text-black/60 font-soft text-s font-satoshi leading-[22px]">
                {f.desc}
              </CardContent>
            </CardHeader>
            <CardFooter className="!text-black/60 font-soft text-s font-satoshi mt-8 leading-[22px]">
              {f.date}
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="flex justify-center mt-6">
        <button className="w-[230px] h-[52px] mt-2 rounded-lg border border-grayy bg-white text-black hover:border-black ">
          Load More Reviews
        </button>
      </div>

      <ProductItem products={clothes} name=" YOU MIGHT ALSO LIKE" />

      {/* Footer */}
      <div className="mt-20">
        <div className="absolute w-full -mt-14 ">
          <div className="bg-black h-[180px] rounded-md flex justify-between ml-[100px] mr-[100px] ">
            <p className="font-bold text-white text-l ml-12 pt-11 leading-none">
              STAY UPTO DATE ABOUT <br /> OUR LATEST OFFERS
            </p>
            <form className="flex flex-col space-y-4 mt-11 mr-12">
              <div className="relative w-m">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <MdEmail size={20} />
                </span>
                <input
                  type="email"
                  className="w-m h-s pl-10 p-3 font-soft border rounded-md"
                  placeholder="Enter your email address"
                />
              </div>
              <input
                type="text"
                className="w-m h-s p-3 border rounded-md placeholder-black font-m text-center"
                placeholder="Subscribe to Newsletter"
              />
            </form>
          </div>
        </div>
        <EndOfThePage />
      </div>
    </div>
  );
}
export default TShirtDetail;
