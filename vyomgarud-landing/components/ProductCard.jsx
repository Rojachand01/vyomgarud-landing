export default function ProductCard({product}){
return (
<div className="bg-[#0e0e10] border border-gray-800 rounded-lg p-5 hover:scale-[1.01] transition-transform">
<div className="flex items-center justify-between">
<div className="text-sm text-gray-400">{product.tag}</div>
<div className="text-sm text-gray-400">CLASSIFIED</div>
</div>
<h4 className="mt-3 font-semibold text-xl">{product.title}</h4>
<p className="mt-2 text-gray-300 text-sm">{product.desc}</p>
<div className="mt-4 flex items-center justify-between">
<button className="px-4 py-2 bg-orangebrand rounded font-semibold">Enquire</button>
<div className="text-xs text-gray-500">Specs • Range • Payload</div>
</div>
</div>
)
}