import HeroSection from "./HeroSection";
import Navbar from "./Navbar";
import ProductPage from "./ProductPage";
import Footer from "./Footer";
import EndOfThePage from "./EndOfThePage";
import { MdEmail } from "react-icons/md";
import Browse from './Browse.jsx';

// import './app.css'
function HomePage() {
  return (
    <>
     <Navbar/>
     <HeroSection/>  
       <div className="bg-black grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 px-4 sm:px-8 py-4 items-center">
        <div className="w-[100px] sm:w-[166px] h-[33px]">
          <img alt="ver" src="../public/assets/versaceNew.png" />
        </div>
        <div className="">
          <img src="../../public/assets/zara.png" />
        </div>
        <div>
          <img src="../../public/assets/gucci.png" />
        </div>
        <div>
          <img src="../../public/assets/prada.png" />
        </div>
        <div>
          <img src="../../public/assets/calvin.png" />
        </div>
      </div> 
      <ProductPage/>
       <Browse />
      <div className=" relative">
 <Footer/>
 <div className="absolute w-full -mt-20 ">
          <div className="bg-black h-[180px] rounded-md flex justify-between  ml-[100px] mr-[100px] ">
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
  
      <EndOfThePage/>
      </div>
     
     
    </>
  );
}
export default HomePage;
