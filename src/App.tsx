/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { 
  IceCream, 
  MapPin, 
  Clock, 
  Instagram, 
  Facebook, 
  ChevronRight, 
  Heart, 
  Leaf, 
  ShoppingBag
} from "lucide-react";
import { useState } from "react";

const flavors = [
  {
    id: 1,
    name: "Chocolate Belga",
    description: "Cacau puro 70% com pedaços de avelã torrada.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=600",
    tag: "Clássico",
    color: "bg-[#4E342E]"
  },
  {
    id: 2,
    name: "Sorbet de Morango",
    description: "Morangos frescos colhidos no dia sem adição de leite.",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=600",
    tag: "Vegano",
    color: "bg-red-400"
  },
  {
    id: 3,
    name: "Pistache Siciliano",
    description: "O verdadeiro sabor da Sicília em cada colherada.",
    image: "https://images.unsplash.com/photo-1543257580-7269da773bf5?auto=format&fit=crop&q=80&w=600",
    tag: "Premium",
    color: "bg-[#8DB061]"
  },
  {
    id: 4,
    name: "Baunilha de Madagascar",
    description: "Favas reais de baunilha com um toque de caramelo salgado.",
    image: "https://images.unsplash.com/photo-1570197788417-0e93323c93bf?auto=format&fit=crop&q=80&w=600",
    tag: "Favorito",
    color: "bg-[#FDF5E6]"
  }
];

export default function App() {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.9]);

  const [activeFlavor, setActiveFlavor] = useState(flavors[0]);

  return (
    <div className="min-h-screen selection:bg-ice-pink selection:text-white">
      {/* Background Pattern */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-pattern" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-4 backdrop-blur-md bg-ice-cream/50">
        <div className="flex items-center gap-2">
          <IceCream className="text-ice-pink w-8 h-8" />
          <span className="text-2xl font-display font-bold text-ice-chocolate tracking-tighter">Gelato & Co.</span>
        </div>
        <div className="hidden md:flex gap-8 items-center text-sm font-medium uppercase tracking-widest text-ice-chocolate/80">
          <a href="#sabores" className="hover:text-ice-pink transition-colors">Sabores</a>
          <a href="#sobre" className="hover:text-ice-pink transition-colors">Nossa História</a>
          <a href="#localizacao" className="hover:text-ice-pink transition-colors">Visite-nos</a>
          <button className="bg-ice-chocolate text-white px-6 py-2 rounded-full hover:bg-ice-pink transition-all shadow-lg shadow-ice-chocolate/10">
            Pedir Online
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden pt-20 px-6">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="z-10 text-center space-y-6 max-w-4xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="meta-label text-ice-pink font-semibold bg-white/50 px-4 py-1 rounded-full text-xs uppercase tracking-[0.2em]">
              Artesanal & Natural
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-display font-black text-ice-chocolate leading-[0.9]"
          >
            SABOR QUE <br />
            <span className="text-ice-pink italic">DERRETE</span> O CORAÇÃO.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-ice-chocolate/70 max-w-2xl mx-auto font-medium"
          >
            Gelatos artesanais feitos diariamente com ingredientes locais, 
            amor e uma pitada de mágica. Venha refrescar seu dia.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
          >
            <button className="group flex items-center gap-2 bg-ice-pink text-white px-8 py-4 rounded-full text-lg font-bold hover:scale-105 transition-transform shadow-xl shadow-ice-pink/20">
              Ver Cardápio <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border-2 border-ice-chocolate text-ice-chocolate px-8 py-4 rounded-full text-lg font-bold hover:bg-ice-chocolate hover:text-white transition-all">
              Nossa Loja
            </button>
          </motion.div>
        </motion.div>

        {/* Floating Elements (Visual Decoration) */}
        <motion.img 
          initial={{ x: -100, rotate: -20, opacity: 0 }}
          animate={{ x: 0, rotate: -10, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=800"
          className="absolute -left-20 top-1/4 w-80 md:w-96 rounded-[3rem] shadow-2xl rotate-[-10deg] hidden lg:block grayscale-[20%] sepia-[10%] hover:scale-105 transition-all duration-500 cursor-pointer"
          alt="Ice cream cone"
        />
        <motion.img 
          initial={{ x: 100, rotate: 20, opacity: 0 }}
          animate={{ x: 0, rotate: 10, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=800"
          className="absolute -right-20 bottom-1/4 w-80 md:w-96 rounded-[3rem] shadow-2xl rotate-[10deg] hidden lg:block grayscale-[20%] sepia-[10%] hover:scale-105 transition-all duration-500 cursor-pointer"
          alt="Ice cream cups"
        />
      </section>

      {/* Features Bar */}
      <section className="bg-ice-mint/30 py-8 border-y-2 border-ice-mint/50">
        <div className="container mx-auto px-6 flex flex-wrap justify-around gap-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white rounded-full text-ice-mint shadow-soft">
              <Leaf size={24} />
            </div>
            <span className="font-display font-semibold uppercase tracking-wider text-sm">100% Orgânico</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white rounded-full text-blue-300 shadow-soft">
              <ShoppingBag size={24} />
            </div>
            <span className="font-display font-semibold uppercase tracking-wider text-sm">Compromisso Local</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white rounded-full text-red-300 shadow-soft">
              <Heart size={24} />
            </div>
            <span className="font-display font-semibold uppercase tracking-wider text-sm">Feito com Amor</span>
          </div>
        </div>
      </section>

      {/* Flavors Section */}
      <section id="sabores" className="py-24 px-6 bg-white relative overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-display font-black leading-none">
                EXPLORE NOSSOS <br />
                <span className="text-ice-mint">MELHORES</span> SABORES.
              </h2>
              <p className="text-ice-chocolate/60 max-w-md font-medium italic">
                De clássicos reconfortantes a combinações exóticas que você nunca imaginou.
              </p>
            </div>
            <button className="text-ice-chocolate font-bold uppercase tracking-widest text-sm border-b-2 border-ice-chocolate hover:text-ice-pink hover:border-ice-pink transition-all pb-1">
              Ver todos os 24 sabores
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {flavors.map((flavor) => (
              <motion.div 
                key={flavor.id}
                whileHover={{ y: -10 }}
                className="group relative bg-ice-cream/30 rounded-[2.5rem] p-4 shadow-soft hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-square overflow-hidden rounded-[2rem] mb-6 relative">
                  <img 
                    src={flavor.image} 
                    alt={flavor.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className={`absolute top-4 left-4 ${flavor.color} text-white text-[10px] uppercase font-bold tracking-widest py-1 px-3 rounded-full`}>
                    {flavor.tag}
                  </span>
                </div>
                <div className="px-2 pb-4">
                  <h3 className="text-xl font-display font-bold mb-2">{flavor.name}</h3>
                  <p className="text-sm text-ice-chocolate/60 font-medium leading-relaxed">
                    {flavor.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-24 px-6">
        <div className="container mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-ice-pink rounded-[3.5rem] rotate-3 -z-10 opacity-20" />
            <img 
              src="https://images.unsplash.com/photo-1560008447-da7ba3e8957c?w=800" 
              alt="Shop Interior" 
              className="w-full h-[500px] object-cover rounded-[3rem] shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-8">
            <span className="text-ice-pink font-bold uppercase tracking-widest text-sm">— Nossa História</span>
            <h2 className="text-4xl md:text-5xl font-display font-black leading-tight">
              PRODUÇÃO <br /> ARTESANAL DESDE 2012.
            </h2>
            <p className="text-lg text-ice-chocolate/70 leading-relaxed font-medium">
              Tudo começou em uma pequena cozinha familiar, onde o desejo por um gelato 
              autêntico superou qualquer barreira. Hoje, mantemos a mesma essência: 
              leite fresco da fazenda, frutas da época e zero conservantes.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <span className="block text-3xl font-display font-black text-ice-pink">12+</span>
                <span className="text-xs uppercase tracking-widest font-bold text-ice-chocolate/50">Anos de Experiência</span>
              </div>
              <div>
                <span className="block text-3xl font-display font-black text-ice-pink">100%</span>
                <span className="text-xs uppercase tracking-widest font-bold text-ice-chocolate/50">Natural & Puro</span>
              </div>
            </div>
            <button className="bg-ice-chocolate text-white px-8 py-4 rounded-full font-bold hover:bg-ice-pink transition-colors">
              Conheça Nossa Fábrica
            </button>
          </div>
        </div>
      </section>

      {/* Visit Section */}
      <section id="localizacao" className="py-24 px-6 bg-ice-chocolate text-ice-cream rounded-[4rem] mx-6 mb-24 overflow-hidden relative">
        <div className="bg-pattern opacity-5 absolute inset-0" />
        
        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <h2 className="text-4xl md:text-6xl font-display font-black leading-none">
                VENHA NOS <br />
                <span className="text-ice-pink italic">VISITAR.</span>
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-ice-cream/10 rounded-2xl">
                    <MapPin className="text-ice-pink" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Localização principal</h4>
                    <p className="text-ice-cream/60">Rua das Flores, 123 — Bairro Doce, São Paulo</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-ice-cream/10 rounded-2xl">
                    <Clock className="text-ice-pink" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Horário de Funcionamento</h4>
                    <p className="text-ice-cream/60">Terça a Domingo: 12h às 22h</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <a href="#" className="w-12 h-12 bg-ice-cream/10 rounded-full flex items-center justify-center hover:bg-ice-pink transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-ice-cream/10 rounded-full flex items-center justify-center hover:bg-ice-pink transition-colors">
                  <Facebook size={20} />
                </a>
              </div>
            </div>
            
            <div className="h-[400px] bg-ice-cream/5 rounded-[3rem] border border-white/10 flex flex-col justify-center items-center text-center p-8 space-y-6">
              <IceCream size={64} className="text-ice-pink opacity-50" />
              <h3 className="text-2xl font-display font-bold italic">Ansioso por um gelato?</h3>
              <p className="text-ice-cream/60 underline cursor-pointer hover:text-white transition-colors">
                Abrir no Google Maps
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-ice-chocolate/5">
        <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <IceCream className="text-ice-pink w-6 h-6" />
            <span className="text-xl font-display font-bold text-ice-chocolate tracking-tighter">Gelato & Co.</span>
          </div>
          
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-ice-chocolate/40">
            <a href="#" className="hover:text-ice-pink">Privacidade</a>
            <a href="#" className="hover:text-ice-pink">Termos</a>
            <a href="#" className="hover:text-ice-pink">Contato</a>
          </div>

          <p className="text-xs text-ice-chocolate/40 font-medium">
            © 2024 Gelato & Co. — Feito com ❤️ e açúcar mascavo.
          </p>
        </div>
      </footer>
    </div>
  );
}
