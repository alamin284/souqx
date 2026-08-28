type Product = {
  image: string;
  alt: string;
  name: string;
  subtitle: string;
  price: string;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex flex-col justify-between space-y-3 rounded-2xl bg-slate-50 p-3">
      <div className="relative h-52 overflow-hidden rounded-xl">
        <span className="absolute left-2 top-2 z-10 rounded-full bg-white/80 px-3 py-0.5 text-[10px] font-medium backdrop-blur-md">
          Beauty
        </span>
        <img
          src={product.image}
          alt={product.alt}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
      </div>
      <div>
        <h4 className="text-xs font-bold text-slate-800">{product.name}</h4>
        <div className="mt-1 flex items-center justify-between">
          <span className="text-[10px] text-slate-400">{product.subtitle}</span>
          <span className="text-xs font-semibold">{product.price}</span>
        </div>
      </div>
    </article>
  );
}
