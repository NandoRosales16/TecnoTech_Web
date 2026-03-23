"use client"; // Necesario para interactividad en Next.js App Router
import { useState } from 'react';
import { ShieldCheck, Lock, Smartphone, Globe, ShoppingCart, ShieldAlert, Cpu, X, Menu } from 'lucide-react';

// Base de datos de productos (Fácil de escalar o conectar a una API)
const PRODUCTS = [
  { id: 1, name: "VPN Ghost Protocol", price: "45.00", icon: <Globe />, cat: "Software", desc: "Cifrado AES-256 sin registros." },
  { id: 2, name: "Hardware Vault Key", price: "89.00", icon: <Lock />, cat: "Hardware", desc: "Doble factor físico FIDO2." },
  { id: 3, name: "Shield RF Box", price: "120.00", icon: <ShieldAlert />, cat: "Privacy", desc: "Bloqueo total de señal RF/GPS." },
];

export default function TechStore() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 font-sans selection:bg-blue-500/30">
      
      {/* NAVBAR FUNCIONAL */}
      <nav className="border-b border-white/5 p-4 bg-black/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-blue-600 w-1.5 h-5 group-hover:h-8 transition-all"></div>
            <h1 className="text-sm font-black tracking-[0.3em] uppercase">TechStore</h1>
          </div>
          
          <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest">
            <button 
              onClick={() => setCartCount(prev => prev + 1)}
              className="relative bg-blue-600/10 hover:bg-blue-600 p-2.5 rounded-sm transition-all group"
            >
              <ShoppingCart size={18} className="group-hover:text-black" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-black w-5 h-5 rounded-full flex items-center justify-center text-[10px] animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="py-28 px-6 max-w-6xl mx-auto text-center md:text-left grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block border border-blue-500/30 bg-blue-500/5 px-4 py-1 mb-6 rounded-full text-[10px] font-mono font-bold text-blue-500 uppercase tracking-widest">
            Hackathon Build v1.0 // Privacy-First
          </div>
          <h2 className="text-6xl md:text-[100px] font-black leading-[0.85] text-white mb-8 tracking-tighter">
            PROTEGE <br /><span className="text-zinc-800">TU DATA.</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-md mb-10 leading-relaxed font-medium">
            Equipamiento de seguridad digital de alto rendimiento. Diseñado para la era de la vigilancia masiva.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-white text-black font-black px-10 py-5 text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all">
              Comprar Ahora
            </button>
            <button className="border border-white/10 text-white font-black px-10 py-5 text-xs uppercase tracking-widest hover:bg-white/5 transition-all">
              Documentación
            </button>
          </div>
        </div>
        <div className="hidden md:flex justify-center relative">
          <div className="absolute inset-0 bg-blue-600/20 blur-[120px] rounded-full"></div>
          <ShieldCheck size={300} strokeWidth={0.5} className="text-blue-600/40 relative z-10" />
        </div>
      </header>

      {/* PRODUCT GRID */}
      <section className="bg-zinc-950 border-y border-white/5 py-1">
        <div className="grid md:grid-cols-3 gap-px bg-white/5">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="bg-black p-12 hover:bg-[#080808] transition-all group relative overflow-hidden">
              <span className="text-[10px] font-bold text-zinc-600 mb-6 block tracking-widest uppercase">{product.cat}</span>
              <div className="mb-8 text-blue-500 group-hover:scale-110 group-hover:text-white transition-all duration-500">
                {product.icon}
              </div>
              <h3 className="text-2xl font-black text-white mb-2 uppercase">{product.name}</h3>
              <p className="text-zinc-600 text-xs mb-8 font-medium">{product.desc}</p>
              <div className="text-2xl font-mono text-blue-500 font-black mb-8">${product.price}</div>
              <button 
                onClick={() => setCartCount(prev => prev + 1)}
                className="w-full border border-zinc-800 text-zinc-400 font-bold py-4 text-[10px] uppercase tracking-widest hover:border-blue-600 hover:text-white transition-all"
              >
                Añadir al Carrito
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER HACKATHON */}
      <footer className="py-20 text-center opacity-40">
        <p className="text-[10px] font-mono uppercase tracking-[0.5em]">
          TechStore // TechStore // Solana Ecosystem 2026
        </p>
      </footer>
    </div>
  );
}