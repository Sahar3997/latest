function EndOfThePage() {
  return (
    <div>
      <div className="  bg-black/10  h-[589px] pt-[150px] w-full">


        <div className=" mx-24 grid grid-cols-5 gap-x-8 gap-y-6 mt-10">
          <img src="../../public/assets/SHOP.CO.png" />
          <p className="font-m tracking-tightest  text-s">COMPANY</p>
          <p className="font-m tracking-tightest text-s">HELP</p>
          <p className="font-m tracking-tightest text-s">FAQ</p>
          <p className="font-m tracking-tightest text-s">RESOURCER</p>
          <p className="font-soft text-xs leading-[25px] text-black/60">
            We have clothes that suits your style and which you’re proud to
            wear. From women to men.
          </p>
          <p className="font-soft text-xs leading-[40px] text-black/60">
            About <br />
            Features <br />
            Works <br /> Careers
          </p>
          <p className="font-soft text-xs leading-[40px] text-black/60">
            Customer Support <br />
            Delivery Details
            <br />
            Terms & Conditions
            <br />
            Privacy Policy
          </p>
          <p className="font-soft text-xs leading-[40px] text-black/60">
            Account
            <br />
            Manage Deliveries
            <br />
            Orders
            <br />
            Payments
          </p>
          <p className="font-soft text-xs leading-[40px] text-black/60">
            Free eBooks
            <br />
            Development Tutorial
            <br />
            How to - Blog
            <br />
            Youtube Playlist
          </p>
          <div className="grid grid-cols-4  ">
            <img className="hover:cursor-pointer"src="../../public/assets/tw.png" />
            <img className="hover:cursor-pointer"src="../../public/assets/fa.png" />
            <img className="hover:cursor-pointer"src="../../public/assets/ins.png" />
            <img className="hover:cursor-pointer"src="../../public/assets/gi.png" />
          </div>
          

        </div>
             
              <hr className=" ml-[100px] mr-[100px] mt-[30px]  border-t border-black/10" />
        <div className="flex justify-between">
       <p className="font-soft text-xs ml-[100px]  mt-[15px] text-black/60">© 2000-2021, All rights reserved</p>
       <div className="flex items-center space-x-[1px] mr-[100px] h-[30px] mt-[15px]">
           <img  className= "w-[46px] h-[30px] "src="../../public/assets/visa.png" />
            <img className= "w-[46px] h-[30px]" src="../../public/assets/colors.png" />
            <img className= "w-[46px] h-[30px]" src="../../public/assets/paypal.png" />
            <img className= "w-[46px] h-[30px]" src="../../public/assets/pay.png" />
            <img className= "w-[46px] h-[30px]" src="../../public/assets/gpay.png" />
       </div>
       </div>
      </div>
  
    </div>
  );
}
export default EndOfThePage;
