export default function Highlights(){
const items = [
'Hardened autonomy — robust in denied comms',
'Precision navigation — RTK-enabled guidance',
'Modular payload stack — rapid field swaps'
]
return (
<div className="mt-6 bg-[#0f0f12] border border-gray-800 rounded-lg p-6 max-w-3xl">
<h4 className="font-semibold text-xl">Highlights</h4>
<ul className="mt-3 space-y-2 text-gray-300">
{items.map((it,i)=> (
<li key={i} className="flex items-start gap-3">
<div className="mt-1 w-3 h-3 bg-orangebrand rounded-full" />
<div>{it}</div>
</li>
))}
</ul>
</div>
)
}