import { motion } from 'framer-motion'


export default function Hero(){
return (
<header className="pt-12">
<div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
<div>
<motion.h1 initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{duration:0.5}} className="text-4xl md:text-5xl font-bold">VyomGarud</motion.h1>
<motion.p initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="mt-3 text-gray-300 max-w-2xl">Military-grade UAV platforms combining precision engineering, hardened autonomy and secure communications.</motion.p>


<div className="mt-6 flex gap-3">
<a href="#contact" className="inline-block bg-orangebrand px-5 py-3 rounded font-semibold">Request Demo</a>
<a href="#about" className="inline-block px-5 py-3 border border-gray-700 rounded">Learn more</a>
</div>
</div>


<motion.div initial={{scale:0.96,opacity:0}} animate={{scale:1,opacity:1}} transition={{delay:0.2}} className="w-full md:w-1/2">
<div className="relative bg-gradient-to-br from-[#0b0b0d] to-[#17171a] rounded-lg p-6 shadow-2xl border border-gray-800">
<div className="h-56 md:h-64 bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&s=0b0b0b')] bg-cover bg-center rounded"></div>
<div className="mt-4 flex items-center justify-between">
<div>
<div className="text-sm text-gray-400">Model</div>
<div className="font-semibold">VG-APX Mk II</div>
</div>
<div className="text-right text-sm text-gray-400">Endurance <div className="font-semibold">18+ hrs</div></div>
</div>
</div>
</motion.div>
</div>
</header>
)
}