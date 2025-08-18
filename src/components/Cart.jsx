import { useState, useEffect } from "react";
import EndOfThePage from "./EndOfThePage";
import { MdEmail } from "react-icons/md";

const Cart = () => {
  const [carts, setCarts] = useState([]);

  // تحميل البيانات من localStorage أول ما تفتح الصفحة
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCarts(savedCart);
  }, []);

  // تحديث الكمية وزيادة
  const increment = (index) => {
    const updatedCart = [...carts];
    updatedCart[index].quantity = (updatedCart[index].quantity || 1) + 1;
    setCarts(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // انقاص الكمية
  const decrement = (index) => {
    const updatedCart = [...carts];
    if ((updatedCart[index].quantity || 1) > 1) {
      updatedCart[index].quantity -= 1;
      setCarts(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    }
  };

  // حساب المجموع
  const total = carts.reduce(
    (acc, item) => acc + (item.price || 0) * (item.quantity || 1),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12">
      <div className="container mx-auto ">
        <div className="flex items-center text-sm space-x-1  mt-3 mb-4">
          <span className="text-black/60 hover:cursor-pointer">Home</span>
          <span className="text-black/60 hover:cursor-pointer">&gt;</span>
          <span className="text-black/60 hover:cursor-pointer">Cart</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-start">
          Your cart
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3">
            {carts.length === 0 ? (
              <p className="text-gray-600">Your cart is empty</p>
            ) : (
              <div className="space-y-6">
                {carts.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="px-6 flex flex-col sm:flex-row items-center gap-3">
                      <div className="w-full lg:w-32 lg:h-32  h-[400px] rounded-xl overflow-hidden shadow-md">
                        <img
                          src={item.image || "../../public/assets/big.png"}
                          alt={item.name}
                          className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                        />
                      </div>

                      <div className="flex-1 ">
                        <div className="flex flex-col gap-3 mt-3">
                          <h3 className="text-xl font-semibold text-gray-900">
                            {item.name}
                          </h3>

                          <div className="flex items-center gap-3">
                            <span className="text-gray-800 font-medium">
                              Size: {item.size}
                            </span>
                          </div>

                          <div>
                            <span className="text-gray-800 font-medium">
                              Color: {item.color}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between  border-t border-gray-100">
                          <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                            <span className="font-semibold text-lg text-gray-900">
                              $
                              {(
                                (item.price || 0) * (item.quantity || 1)
                              ).toFixed(2)}
                            </span>
                          </div>

                          <div className="flex gap-4 ">
                            <div className="border-t border-gray-200">
                              <div className="flex items-center gap-4 mb-2">
                                <div className="w-[170px] h-[52px] flex items-center border border-gray-300 rounded-lg overflow-hidden">
                                  <div
                                    onClick={() => decrement(index)}
                                    className="px-3 pl-9 py-2  cursor-pointer "
                                  >
                                    -
                                  </div>
                                  <span className="px-4 py-2 text-center font-medium w-12">
                                    {item.quantity || 1}
                                  </span>
                                  <div
                                    onClick={() => increment(index)}
                                    className="px-3 py-2 cursor-pointer "
                                  >
                                    +
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {carts.length > 0 && (
            <div className="lg:w-1/3">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Discount (-20%)</span>
                    <span>$5.00</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span>$5.00</span>
                  </div>
                  <div className="h-px bg-gray-200"></div>
                  <div className="flex justify-between text-lg font-semibold text-gray-900">
                    <span>Total</span>
                    <span>${(total + 5).toFixed(2)}</span>
                  </div>
                  <div className="grid grid-cols-4">
                    <div className="col-span-3">
                      <input
                        type="text"
                        className="bg-slate-100 border-2 w-full border-gray-200-50 outline-none shadow-sm rounded-md py-2"
                      />
                    </div>
                    <div className=" flex justify-center items-center">
                      <div className="bg-gray-200 px-4 py-2 rounded-lg text-center cursor-pointer">
                        Apply
                      </div>
                    </div>
                  </div>
                </div>

                <a className="mt-6 block w-full bg-black text-white text-center py-3 rounded-lg font-medium hover:bg-slate-950 transition">
                  Checkout
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-32">
        <div className="absolute w-full -mt-14 ">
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
        <EndOfThePage />
      </div>
    </div>
  );
};

export default Cart;
