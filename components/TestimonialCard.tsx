type Testimonial = {
  image: string;
  name: string;
  text: string;
};

export default function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className="space-y-3 rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center space-x-3">
        <img src={item.image} alt={`${item.name} avatar`} className="h-10 w-10 rounded-full object-cover" />
        <div>
          <h4 className="text-xs font-bold">{item.name}</h4>
          <div className="flex items-center space-x-1 text-[10px] text-yellow-500">
            <span>★</span>
            <span className="font-semibold text-slate-700">4.9</span>
          </div>
        </div>
      </div>
      <p className="text-[11px] leading-relaxed text-slate-500">{item.text}</p>
    </article>
  );
}
