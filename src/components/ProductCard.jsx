import { renderStars, discountedPrice } from "../utils/helpers";

const ProductCard = ({ product }) => {
  const {
    title,
    description,
    price,
    discountPercentage,
    rating,
    stock,
    brand,
    category,
    thumbnail,
  } = product;

  const finalPrice = discountedPrice(price, discountPercentage);
  const stars = renderStars(rating);
  const isLowStock = stock < 15;

  return (
    <div
      className="card-glow relative group rounded-[20px] overflow-hidden
                 bg-[#1c1207] border border-orange-950/60
                 hover:border-orange-500/40
                 transition-all duration-300
                 hover:shadow-[0_12px_48px_rgba(249,115,22,0.2)]
                 hover:-translate-y-2 flex flex-col"
    >
      {/* ── Image ── */}
      <div className="relative h-52 overflow-hidden bg-[#271a09]">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />

        {/* Gradient overlay at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1c1207] to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
          {discountPercentage > 0 ? (
            <span
              className="text-[0.68rem] font-bold px-2.5 py-1 rounded-full
                         bg-gradient-to-r from-orange-500 to-amber-500
                         text-white shadow-lg"
            >
              {Math.round(discountPercentage)}% OFF
            </span>
          ) : (
            <span />
          )}

          {isLowStock && (
            <span
              className="text-[0.68rem] font-semibold px-2.5 py-1 rounded-full
                         bg-red-600/90 text-white backdrop-blur-sm"
            >
              {stock} left
            </span>
          )}
        </div>

        {/* Category pill at bottom-left of image */}
        <span
          className="absolute bottom-3 left-3 text-[0.65rem] font-bold uppercase
                     tracking-widest px-2.5 py-1 rounded-full
                     bg-orange-500/20 border border-orange-500/30 text-orange-300"
        >
          {category}
        </span>
      </div>

      {/* ── Body ── */}
      <div className="p-5 flex flex-col flex-1">
        {/* Brand */}
        <p className="text-[0.72rem] font-semibold text-orange-400/60 mb-1.5 uppercase tracking-wide">
          {brand}
        </p>

        {/* Title */}
        <h3 className="text-[0.95rem] font-bold text-orange-50 line-clamp-2 leading-snug mb-2
                       group-hover:text-white transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-[0.76rem] text-orange-200/30 line-clamp-2 leading-relaxed flex-1 mb-4">
          {description}
        </p>

        {/* Stars + rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex gap-0.5">
            {stars.map((type, i) => (
              <svg key={i} viewBox="0 0 24 24" className="w-3.5 h-3.5">
                {type === "full" && (
                  <path
                    fill="#fb923c"
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  />
                )}
                {type === "half" && (
                  <path
                    fill="#fb923c"
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77V2z"
                  />
                )}
                {type === "empty" && (
                  <path
                    fill="#2a1a0a"
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  />
                )}
              </svg>
            ))}
          </div>
          <span className="text-[0.72rem] font-semibold text-orange-300/50">
            {rating.toFixed(1)}
          </span>
          <span className="text-[0.68rem] text-orange-200/20">· {stock} in stock</span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto">
          <div>
            <div className="text-xl font-extrabold text-white tracking-tight">
              ${finalPrice}
            </div>
            {discountPercentage > 0 && (
              <div className="text-[0.72rem] text-orange-200/30 line-through">
                ${price}
              </div>
            )}
          </div>

          <button
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold
                       text-[#0c0804] bg-gradient-to-r from-orange-400 to-amber-400
                       hover:from-orange-300 hover:to-amber-300
                       hover:shadow-[0_0_24px_rgba(251,146,60,0.5)]
                       active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M11 9h2V6h3V4h-3V1h-2v3H8v2h3v3zm-4 9c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zm-9.83-3.25l.03-.12.9-1.63H19c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0023.45 4H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C5.1 14.37 5 14.69 5 15c0 1.1.9 2 2 2h12v-2H7.42c-.13 0-.25-.11-.25-.25z"/>
            </svg>
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
