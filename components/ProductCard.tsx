import Link from "next/link";

interface ProductCardProps {
  title: string;
  image: string;
  currentPrice: number;
  url: string;
}

const ProductCard = ({ title, image, currentPrice, url }: ProductCardProps) => {
  return (
    <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-blue-500/20">
      {/* Product Image */}
      <div className="flex h-72 items-center justify-center rounded-t-2xl bg-white/10 p-6">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Product Details */}
      <div className="space-y-5 p-6">
        {/* Title */}
        <h2 className="line-clamp-3 text-xl font-semibold leading-7 text-white">
          {title}
        </h2>

        {/* Price & Button */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Current Price</p>
            <p className="text-3xl font-bold text-emerald-400">
              ₹{currentPrice.toLocaleString()}
            </p>
          </div>

          <Link
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            View Product
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
