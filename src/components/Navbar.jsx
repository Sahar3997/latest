import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { FaRegUserCircle } from "react-icons/fa";
import { SlBasket } from "react-icons/sl";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
 
} from "@/components/ui/navigation-menu";

export default function Navbar() {
  const [selectedOption, setSelectedOption] = useState("Shop");

  return (
    <>
      <p className="bg-black text-white text-center">
        Sign up and get 20% off to your first order.
        <span className="underline cursor-pointer"> Sign Up Now</span>
      </p>

      <nav className="bg-white text-black px-14 py-3 flex items-center w-full justify-between">
    
        <div className="flex items-center space-x-8">
          <img
            src="/assets/SHOP.CO.png"
            alt="Logo"
            className="w-[160px] h-[22px] object-contain"
          />

          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <select
                  value={selectedOption}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  className="bg-white text-black border-gray-300 h-8 rounded-md"
                >
                  <option>Shop</option>
                  <option>Store</option>
                  <option>Discount</option>
                </select>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuItem className="px-3 text-black hover:cursor-pointer ">On Sale</NavigationMenuItem>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuItem className="px-3 text-black hover:cursor-pointer">New Arrivals</NavigationMenuItem>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuItem className="px-3 text-black hover:cursor-pointer">Brands</NavigationMenuItem>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* search */}
        <div className="relative w-[510px]">
          <input
            type="text"
            placeholder="Search..."
            className="rounded-full w-full bg-gray-200 px-3 py-1 pl-10 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
        </div>

        {/* icons */}
        <div className="flex items-center space-x-4 text-lg">
          <SlBasket />
          <FaRegUserCircle />
        </div>
      </nav>
    </>
  );
}
