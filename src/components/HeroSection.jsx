function HeroSection() {
  return (
    <div>
     
      <div className="bg-gray-100">
       
        {/* content + img */}
        <div className="grid grid-cols-2 min-h-full">
         
          {/* content */}
          <div className="flex flex-col ml-[55px] justify-center">
          
            <h1 className="text-black font-bold">
           
              FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
            </h1>
            <p className="text-sm text-black/60 mt-5">
             
              Browse through our diverse range of meticulously crafted garments,
              designed <br /> to bring out your individuality and cater to your
              sense of style.
            </p>
            <div>
              
              <button className="bg-black text-white w-[210px] h-[52px] py-4 put mt-5">
               
                Shop Now
              </button>
            </div>
            {/* cards */}
            <div className="flex items-center">
              
              <div className="px-5 flex flex-col items-center">
                {" "}
                <h3 className="text-black font-bold text-[40px]">200+</h3>{" "}
                <p>International Brand</p>{" "}
              </div>{" "}
              <hr className="w-px h-16 bg-gray-300 mx-2 border-0" />{" "}
              <div className="px-5 flex flex-col mb-2 items-center">
                {" "}
                <h3 className="text-black font-bold text-[40px]">
                  2,000+
                </h3>{" "}
                <p>High-Quality Products</p>
              </div>{" "}
              <hr className="w-px h-16 bg-gray-300 mx-2 border-0" />
              <div className="px-5 flex flex-col items-center mb-4">
                
                <h3 className="text-black font-bold text-[40px] ">
                  30,000+
                </h3>
                <p>Happy Customers</p>
              </div>
            </div>
            {/* ====cards */}
          </div>
          {/*=== content */}
           {/* img */}
          <div className="relative overflow-hidden min-h-full flex items-center ">
            {" "}
            <img
              src="/assets/fashions.jpg"
              alt="Fashion"
              className="w-full h-[663px] object-cover object-[center_20%] "
            />{" "}
            <img
              src="/assets/star.png"
              alt="Star"
              className="absolute top-[45%] left-14 z-50 w-[56px] h-[56px]"
            />
            <img
              src="/assets/star.png"
              alt="Star Right"
              className="absolute top-[20%] z-50 right-[10%] w-[104px] h-[104px]"
            />
          </div>
          {/* =====img */}
        </div>
        {/* ======content+img */}
      </div>
    </div>
  );
}
export default HeroSection;