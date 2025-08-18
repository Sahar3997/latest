import Navbar from "./Navbar";
import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { GiSettingsKnobs } from "react-icons/gi";
import { Card } from "@/components/ui/card";
import EndOfThePage from "./EndOfThePage";
import { MdEmail } from "react-icons/md";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./ui/accordion";

import Items from "./Items.jsx";
import { one, three, two } from "./data.jsx";

function CategoryPage() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedDressStyle, setSelectedDressStyle] = useState(null);
  const [range, setRange] = useState([20, 80]);

  const categories = ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];
  const Sizes = [
    { size: "XX-Small" },
    { size: "X-Small" },
    { size: "Small" },
    { size: "Medium" },
    { size: "Large" },
    { size: "X-Large" },
    { size: "XX-Large" },
    { size: "3X-Large" },
    { size: "4X-Large" },
  ];
  const dressStyles = ["Casual", "Formal", "Party", "Gym"];
  const colors = [
    "#00C12B",
    "#F50606",
    "#F5DD06",
    "#F57906",
    "#06CAF5",
    "#063AF5",
    "#7D06F5",
    "#F506A4",
    "#FFFFFF",
    "#000000",
  ];

 
  const colorNames = {
    "#00C12B": "Green",
    "#F50606": "Red",
    "#F5DD06": "Yellow",
    "#F57906": "Orange",
    "#06CAF5": "Cyan",
    "#063AF5": "Blue",
    "#7D06F5": "Purple",
    "#F506A4": "Pink",
    "#FFFFFF": "White",
    "#000000": "Black",
  };

  const toggleSize = (size) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter((s) => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  const handleCategoryClick = (index) => {
    setSelectedCategory(index);
  };

  const handleDressClick = (index) => {
    setSelectedDressStyle(index);
  };

  const handleApplyFilter = () => {
    console.log(
      "Selected Category:",
      selectedCategory !== null ? categories[selectedCategory] : "None"
    );
    console.log(
      "Selected Colors:",
      selectedColors.length > 0
        ? selectedColors.map((c) => colorNames[c]).join(", ")
        : "None"
    );
    console.log(
      "Selected Sizes:",
      selectedSizes.length > 0 ? selectedSizes.join(", ") : "None"
    );
    console.log(
      "Selected Dress Style:",
      selectedDressStyle !== null ? dressStyles[selectedDressStyle] : "None"
    );
    console.log("Selected Price Range:", `${range[0]} - ${range[1]}`);
  };

  return (
    <div className="">
      <Navbar />
      <hr className="ml-[55px] mr-[55px] mt-[10px] border-t border-black/10" />

      <div className="flex items-center text-sm space-x-1 ml-[55px] mt-3 ">
        <span className="text-black/60 hover:cursor-pointer ml-3">Home</span>
        <span className="text-black/60 hover:cursor-pointer ml-4">&gt;</span>
        <span className="text-black font-medium ml-4">Casual</span>
      </div>

      <div className="mr-[55px] ml-[55px]">
        <div className="grid grid-cols-4 ">
          <div className="col-span-1">
            {/* side menu */}
            <Card className="w-[295px] h-[1220px] rounded-sm mt-4 transform transition-transform duration-300 hover:cursor-pointer hover:-translate-y-3">
              <Accordion type="multiple" collapsible className="ml-5 mr-5 mt-5">
                {/* Filters */}
                <AccordionItem value="filters">
                  <AccordionTrigger
                    showChevron={false}
                    className="flex justify-between items-center"
                  >
                    <p className="text-med font-satoshi">Filters</p>
                    <GiSettingsKnobs size={20} />
                  </AccordionTrigger>
                  <AccordionContent>
                    {categories.map((category, index) => (
                      <div
                        key={index}
                        onClick={() => handleCategoryClick(index)}
                        className={`flex justify-between px-2 py-1 rounded cursor-pointer transition-colors ${
                          selectedCategory === index
                            ? "bg-gray-200 text-black"
                            : "bg-transparent"
                        }`}
                      >
                        <p
                          className={`font-satoshi text-sm ${
                            selectedCategory === index
                              ? "text-black"
                              : "text-black/60"
                          }`}
                        >
                          {category}
                        </p>
                        <p
                          className={`w-[11.5px] h-[6.5px] font-satoshi text-sm ${
                            selectedCategory === index
                              ? "text-black"
                              : "text-black/60"
                          }`}
                        >
                          &gt;
                        </p>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>

                {/* Price */}
                <AccordionItem value="price">
                  <AccordionTrigger className="flex justify-between items-center">
                    <p className="text-med font-satoshi">Price</p>
                  </AccordionTrigger>
                  <AccordionContent></AccordionContent>
                </AccordionItem>

                {/* Colors */}
                <AccordionItem value="colors">
                  <AccordionTrigger className="flex justify-between items-center">
                    <p className="text-med font-satoshi">Colors</p>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="grid grid-cols-5 gap-1 mt-3">
                      {colors.map((color, index) => (
                        <div
                          key={index}
                          onClick={() => {
                            if (selectedColors.includes(color)) {
                              setSelectedColors(
                                selectedColors.filter((c) => c !== color)
                              );
                            } else {
                              setSelectedColors([...selectedColors, color]);
                            }
                          }}
                          style={{ backgroundColor: color }}
                          className={`
                            w-[37px] h-[37px] rounded-full cursor-pointer border flex items-center justify-center
                            ${
                              selectedColors.includes(color)
                                ? "border-black"
                                : "border-gray-300"
                            }
                          `}
                        >
                          {selectedColors.includes(color) && (
                            <span className="text-white font-bold">✓</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Size */}
                <AccordionItem value="size">
                  <AccordionTrigger className="flex justify-between items-center">
                    <p className="text-med font-satoshi">Size</p>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="grid grid-cols-2 mt-3 ">
                      {Sizes.map((s) => (
                        <button
                          key={s.size}
                          onClick={() => toggleSize(s.size)}
                          className={`rounded-lg border-2 ${
                            selectedSizes.includes(s.size)
                              ? "bg-black text-white border-white "
                              : "bg-white text-black/60 border-white"
                          }`}
                        >
                          {s.size}
                        </button>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* Dress Style */}
                <AccordionItem value="dressStyle">
                  <AccordionTrigger className="flex justify-between items-center">
                    <p className="text-med font-satoshi">Dress Style</p>
                  </AccordionTrigger>
                  <AccordionContent>
                    {dressStyles.map((style, index) => (
                      <div
                        key={index}
                        onClick={() => handleDressClick(index)}
                        className={`flex justify-between px-2 py-1 rounded cursor-pointer transition-colors ${
                          selectedDressStyle === index
                            ? "bg-gray-200 text-black"
                            : "bg-transparent"
                        }`}
                      >
                        <p
                          className={`font-satoshi text-sm ${
                            selectedDressStyle === index
                              ? "text-black"
                              : "text-black/60"
                          }`}
                        >
                          {style}
                        </p>
                        <p
                          className={`w-[11.5px] h-[6.5px] font-satoshi text-sm ${
                            selectedDressStyle === index
                              ? "text-black"
                              : "text-black/60"
                          }`}
                        >
                          &gt;
                        </p>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <button
                onClick={handleApplyFilter}
                className=" ml-5 mt-16 pt-[16px] pb-[16px] pr-[54px] pl-[54px]  bg-black text-white font-satoshi rounded-lg w-[247px] h-[48px]"
              >
                Apply Filter
              </button>
            </Card>
          </div>

          {/* content */}
          <div className="col-span-3 ">
            <div className="flex justify-between w-full mt-4">
              <p className="text-md font-satoshi ml-4">Casual</p>
              <div className="flex space-x-2">
                <p className="font-satoshi text-s mt-1 text-black/60">
                  Showing 1-10 of 100 Products
                </p>
                <p className="font-satoshi text-s mt-1 text-black/60 flex">
                  Sort by:
                  <span className="font-satoshi text-s text-black cursor-pointer ml-1">
                    Most Popular
                  </span>
                  <IoIosArrowDown className="ml-1 mt-1 cursor-pointer text-black" />
                </p>
              </div>
            </div>
            <div className="">
              <Items className="" products={one} />
              <Items products={two} />
              <Items products={three} />
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter & End of Page */}
      <div className="mt-28">
        <div className="absolute w-full -mt-14">
          <div className="bg-black h-[180px] rounded-md flex justify-between ml-[100px] mr-[100px]">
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

export default CategoryPage;
