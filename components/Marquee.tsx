const items = [
  { bg: "bg-yellow-400", text: "text-black" },
  { bg: "bg-slate-900", text: "text-white" },
  { bg: "bg-[#574238]", text: "text-white" },
];

function DiscountItem({ bg, text }: { bg: string; text: string }) {
  return (
    <div className="flex items-center space-x-3 px-5">
      <span className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${bg} ${text}`}>
        50%
      </span>
      <span>↗</span>
      <span className="font-serif-italic">Discount</span>
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="overflow-hidden border-y border-slate-200 bg-white py-6">
      <div className="marquee-track flex items-center text-2xl font-light whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <DiscountItem key={i} {...item} />
        ))}
      </div>
    </section>
  );
}
