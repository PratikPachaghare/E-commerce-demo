import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useState, useEffect } from 'react';
import { 
  ArrowRight, Truck, ShieldCheck, Star, CreditCard, Clock, 
  Sparkles, PlayCircle 
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

// --- FIXED IMAGE DATA (Reliable URLs) ---
const heroSlides = [
  {
    id: 1,
    // Theme: Beauty / Skincare
    // Main: Close up model face | Small: Cream texture
    main: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=800&q=80",
    small: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80"
  },
  {
    id: 2,
    // Theme: Home / Decor
    // Main: Minimalist Room | Small: Candle/Vase detail
    main: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80",
    small: "https://th.bing.com/th/id/OIP.6CmGcF-r6kraQQFNvmqFwAHaHa?w=178&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
  },
  {
    id: 3,
    // Theme: Lifestyle / Fashion
    // Main: Girl with Tote Bag | Small: Silk Fabric detail
    main: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
    small: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80"
  }
];

export default function Home() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // --- AUTOMATIC SLIDESHOW LOGIC ---
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3000); // 3 Seconds for a relaxed, luxury feel
    return () => clearInterval(interval);
  }, []);

  const handleCategoryClick = (catName) => {
    navigate(`/products?category=${catName}`);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-stone-800 overflow-x-hidden">
      
      {/* --- CUSTOM ANIMATIONS --- */}
      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        .animate-float-slow { animation: float-slow 8s ease-in-out infinite; }
      `}</style>

      {/* --- HERO SECTION --- */}
      <section className="relative bg-[#1C1C1B] text-[#E6D4B9] pt-12 pb-20 lg:py-28 overflow-hidden">
        
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#B08968] rounded-full blur-[120px] opacity-20"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#4a4a4a] rounded-full blur-[100px] opacity-20"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-24">
            
            {/* --- LEFT SIDE: DYNAMIC IMAGE STACK --- */}
            <div className="w-full lg:w-1/2 relative h-[450px] sm:h-[550px] lg:h-[600px]">
                
                {/* 1. MAIN ARCH IMAGE (Slideshow) */}
                <div className="absolute left-0 top-0 w-[75%] h-[90%] z-10 animate-float-slow">
                    <div className="relative w-full h-full rounded-t-[100px] rounded-b-[20px] overflow-hidden border border-white/10 shadow-2xl bg-[#2A2A2A]">
                        {heroSlides.map((slide, index) => (
                            <img 
                                key={slide.id}
                                src={slide.main} 
                                alt="Lifestyle Main" 
                                className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out
                                    ${index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}
                                `}
                            />
                        ))}
                        {/* Dark Overlay for depth */}
                        <div className="absolute inset-0 bg-black/10"></div>
                    </div>
                </div>

                {/* 2. SMALL FLOATING IMAGE (Slideshow) */}
                <div className="absolute right-4 bottom-12 w-[50%] h-[40%] z-20">
                     <div className="relative w-full h-full rounded-xl overflow-hidden border-4 border-[#1C1C1B] shadow-2xl bg-[#333]">
                        {heroSlides.map((slide, index) => (
                            <img 
                                key={`small-${slide.id}`}
                                src={slide.small} 
                                alt="Detail Texture" 
                                className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out delay-100
                                    ${index === currentSlide ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}
                                `}
                            />
                        ))}
                     </div>
                </div>

                {/* 3. STATIC BADGE */}
                <div className="absolute top-10 right-2 lg:-right-6 z-30">
                    <div className="w-24 h-24 lg:w-28 lg:h-28 bg-[#B08968]/90 backdrop-blur-md rounded-full flex items-center justify-center text-center p-2 shadow-xl border border-white/20 animate-pulse">
                        <span className="font-serif text-[#1C1C1B] text-xs font-bold leading-tight uppercase tracking-wide">
                            New<br/>Arrivals<br/>Daily
                        </span>
                    </div>
                </div>
            </div>

            {/* --- RIGHT SIDE: CONTENT --- */}
            <div className="w-full lg:w-1/2 text-center lg:text-left space-y-8">
                
                <div className="inline-flex items-center gap-2 border border-[#B08968]/50 rounded-full px-5 py-2 text-[#B08968] tracking-widest text-xs uppercase font-bold">
                    <Sparkles size={14} /> 
                    <span className="animate-pulse">Live Organic</span>
                </div>

                <h1 className="text-5xl lg:text-7xl font-serif font-medium leading-[1.1] text-white">
                    Experience the <br/>
                    <span className="italic text-[#B08968]">Art of Living</span>
                </h1>

                <p className="text-stone-400 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-light">
                    A curated collection of nature-inspired beauty, sustainable home essentials, and timeless accessories designed to elevate your daily ritual.
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start pt-4">
                    <button onClick={() => navigate('/products')} className="group relative px-8 py-4 bg-[#E6D4B9] text-[#1C1C1B] font-bold rounded-full overflow-hidden transition-all hover:scale-105 shadow-[0_0_20px_rgba(230,212,185,0.3)]">
                        <span className="relative z-10 flex items-center gap-2">
                            Shop Collection <ArrowRight size={18} className="group-hover:translate-x-1 transition"/>
                        </span>
                    </button>
                    
                    <button className="flex items-center gap-3 px-8 py-4 text-[#E6D4B9] border border-[#E6D4B9]/30 rounded-full hover:bg-[#E6D4B9]/10 transition font-medium">
                        <PlayCircle size={20} /> Watch Film
                    </button>
                </div>

                {/* Trust Indicators */}
                <div className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-stone-500 text-sm font-medium">
                     <span className="flex items-center gap-2 text-stone-400"><Star size={16} className="text-[#B08968]"/> 5-Star Rated</span>
                     <span className="w-1.5 h-1.5 bg-stone-700 rounded-full"></span>
                     <span className="text-stone-400">Cruelty Free</span>
                     <span className="w-1.5 h-1.5 bg-stone-700 rounded-full"></span>
                     <span className="text-stone-400">Global Shipping</span>
                </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- TRUST STRIP --- */}
      <div className="border-b border-[#EAE0D5] bg-white relative z-20">
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                    {icon: Truck, title: "Free Shipping", text: "On orders over $50"},
                    {icon: Clock, title: "Fast Delivery", text: "2-3 business days"},
                    {icon: ShieldCheck, title: "Secure Payment", text: "100% protected"},
                    {icon: CreditCard, title: "Easy Returns", text: "30 day guarantee"},
                ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 justify-center md:justify-start group">
                        <div className="bg-[#FDFBF7] p-3 rounded-full text-[#B08968] group-hover:scale-110 transition duration-300">
                            <item.icon size={24} strokeWidth={1.5} />
                        </div>
                        <div>
                            <h4 className="font-serif font-bold text-stone-800 text-sm">{item.title}</h4>
                            <p className="text-xs text-stone-500">{item.text}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* --- CATEGORIES --- */}
      <section className="container mx-auto px-4 py-20">
        <div className="flex justify-between items-end mb-10">
            <div>
                <span className="text-[#B08968] font-bold tracking-widest text-xs uppercase mb-2 block">Departments</span>
                <h2 className="text-3xl md:text-4xl font-serif text-stone-800">Explore by Category</h2>
            </div>
            <Link to="/products" className="text-stone-800 text-sm font-bold border-b border-stone-800 hover:text-[#B08968] hover:border-[#B08968] transition pb-1">View All</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((cat, idx) => (
                <div 
                    key={idx} 
                    onClick={() => handleCategoryClick(cat.name)}
                    className="group relative h-52 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition duration-500"
                >
                    <div className="absolute inset-0 bg-[#EAE0D5] group-hover:bg-[#1C1C1B] transition duration-500"></div>
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl group-hover:bg-[#B08968]/40 transition"></div>
                    
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 z-10">
                        <span className="text-4xl group-hover:scale-125 group-hover:-translate-y-2 transition duration-500 filter drop-shadow-lg">{cat.icon}</span>
                        <span className="font-serif text-xl text-stone-800 group-hover:text-[#E6D4B9] transition font-medium tracking-wide">{cat.name}</span>
                    </div>
                </div>
            ))}
        </div>
      </section>

      {/* --- FEATURED BANNER (Fixed Image) --- */}
      <section className="py-10 px-4">
          <div className="container mx-auto bg-[#E6D4B9] rounded-[2rem] p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white opacity-20 blur-[100px] rounded-full pointer-events-none"></div>

              <div className="lg:w-1/2 space-y-6 relative z-10">
                  <span className="bg-[#1C1C1B] text-[#E6D4B9] px-4 py-1.5 text-xs font-bold rounded-full uppercase tracking-widest inline-block">Editor's Pick</span>
                  <h2 className="text-4xl md:text-6xl font-serif text-[#1C1C1B] leading-tight">The Home & Body <br/>Refresh Kit</h2>
                  <p className="text-stone-800 text-lg">Upgrade your daily routine with our curated set of essentials. Includes aromatic diffuser, organic serum, and a soft-touch tote.</p>
                  <button onClick={() => navigate('/products')} className="bg-[#1C1C1B] text-white px-10 py-4 rounded-full font-bold hover:bg-stone-800 transition shadow-xl mt-4">
                      Shop The Look
                  </button>
              </div>
              <div className="lg:w-1/2 flex justify-center relative">
                  <div className="relative">
                      <div className="absolute inset-0 bg-black/10 rounded-2xl transform rotate-6 scale-95 blur-sm"></div>
                      <img 
                        src="https://images.unsplash.com/photo-1544367563-12123d8965cd?auto=format&fit=crop&w=800&q=80" 
                        className="relative z-10 rounded-2xl shadow-2xl rotate-2 hover:rotate-0 transition duration-700 border-4 border-white/40 w-full max-w-md"
                        alt="Refresh Kit"
                      />
                  </div>
              </div>
          </div>
      </section>

      {/* --- PRODUCT GRID --- */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
           <span className="text-[#B08968] font-bold tracking-widest text-xs uppercase">Curated For You</span>
           <h2 className="text-4xl font-serif text-stone-800 mt-3">Trending Now</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {products.slice(0, 8).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <button onClick={() => navigate('/products')} className="border-2 border-[#1C1C1B] text-[#1C1C1B] px-12 py-3 rounded-full font-bold hover:bg-[#1C1C1B] hover:text-white transition duration-300">
                Load More Products
            </button>
        </div>
      </section>

    </div>
  );
}