import Head from 'next/head'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import Highlights from '../components/Highlights'
import Footer from '../components/Footer'


const products = [
{ title: 'Autonomous Recon UAV', desc: 'Long-endurance, stealth profile, advanced sensors', tag: 'RECON' },
{ title: 'Payload Delivery Drone', desc: 'High-precision delivery with secure drop mechanism', tag: 'CARGO' },
{ title: 'Electronic Warfare Suite', desc: 'Soft-kill capability with secure comms', tag: 'EW' }
]


export default function Home() {
return (
<div className="min-h-screen bg-charcoal text-white font-poppins">
<Head>
<title>VyomGarud — UAV Systems</title>
<meta name="description" content="VyomGarud — advanced UAV systems. Military-grade, precision engineering." />
</Head>


<main className="max-w-6xl mx-auto px-6">
<Hero />


<section className="mt-14">
<motion.h2 initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="text-3xl font-semibold">About VyomGarud</motion.h2>
<p className="mt-4 text-gray-300 max-w-3xl">VyomGarud builds mission-critical unmanned aerial systems optimized for reliability and autonomy. We blend aerospace engineering with hardened software to create platforms that operate in the most demanding environments.</p>
</section>


<section className="mt-12">
<h3 className="text-2xl font-semibold">Capabilities & Products</h3>
<div className="grid gap-6 md:grid-cols-3 mt-6">
{products.map((p) => (
<ProductCard key={p.title} product={p} />
))}
</div>
</section>


<section className="mt-12">
<Highlights />
</section>


<section className="mt-12">
<h3 className="text-2xl font-semibold">Contact</h3>
<p className="text-gray-300 mt-3">Interested in a demo or collaboration? Send a quick message.</p>
<form className="mt-4 grid gap-3 max-w-xl">
<input className="bg-[#0f0f12] border border-gray-800 rounded p-3" placeholder="Your name" />
<input className="bg-[#0f0f12] border border-gray-800 rounded p-3" placeholder="Email" />
<textarea className="bg-[#0f0f12] border border-gray-800 rounded p-3" rows="4" placeholder="Message" />
<button className="w-fit px-5 py-3 bg-orangebrand rounded font-semibold">Send</button>
</form>
</section>


<Footer />
</main>
</div>
)
}