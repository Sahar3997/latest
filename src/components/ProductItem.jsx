import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

function ProductItem({ products, name, button }) {
  return (
    <div className="mb-10 mt-10 w-full">
      <div className="flex justify-center mb-10">
        <h1 className="text-black font-bold text-l">{name}</h1>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 px-20  gap-8 w-full ">
        {products.map((p) => {
          const fullStars = Math.floor(p.rating);
          const hasHalfStar = p.rating - fullStars >= 0.5;
          const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

          return (
            <div key={p.id}>
              <img
                src={p.img}
                alt=""
                className="h-[298px] w-[295px] rounded-3xl transform transition-transform duration-300 hover:cursor-pointer hover:-translate-y-3"
              />
              <h3 className="mt-4 text-black lg:font-bold lg:text-lg truncate overflow-hidden whitespace-nowrap">
                {p.name}
              </h3>

              <div className="mt-2 flex items-center text-yellow-500">
                {[...Array(fullStars)].map((_, i) => (
                  <FaStar key={`full-${i}`} className="w-4 h-4" />
                ))}

                {hasHalfStar && <FaStarHalfAlt className="w-4 h-4" />}

                {[...Array(emptyStars)].map((_, i) => (
                  <FaRegStar key={`empty-${i}`} className="w-4 h-4" />
                ))}

                <span className="ml-2 text-black font-semibold ">
                  {p.rating} <span className="text-gray-500"> /5</span> 
                </span>
              </div>

              <div className="flex">
                <p className="mr-4 text-black font-bold">${p.price}</p>
                {p.originalPrice && (
                  <div>
                    <span className="text-sm line-through font-bold text-gray-400 mr-6">
                      ${p.originalPrice}
                    </span>
                    <span className="text-sm bg-gold text-red-600 rounded-2xl px-2">
                      -{Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)}%
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center mt-10">
        <div className="cursor-pointer rounded-2xl bg-slate-50 px-10 py-2 text-black">
          {button}
        </div>
      </div>
    </div>
  );
}

export default ProductItem;
