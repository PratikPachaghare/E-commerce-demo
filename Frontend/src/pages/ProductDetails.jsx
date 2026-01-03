import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { 
  Star, ShoppingBag, Truck, ShieldCheck, Heart, Share2, 
  ChevronLeft, ChevronRight, Minus, Plus, ArrowRight,
  Leaf, Droplets, PenTool, CheckCircle, ThumbsUp, User
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [pincode, setPincode] = useState('');
  const [quantity, setQuantity] = useState(1);
  const scrollRef = useRef(null);

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);
  
  const product = products.find((p) => p.id === parseInt(id));

  // --- MOCK REVIEWS DATA ---
  const reviews = [
    { id: 1, user: "Elena R.", date: "Oct 12, 2024", rating: 5, title: "Exceeded Expectations", content: "The quality of the material is unmatched. It feels substantial yet soft. The packaging was also a delightful experience." },
    { id: 2, user: "Marcus T.", date: "Sep 28, 2024", rating: 5, title: "Perfect for my home", content: "I was hesitant about the price, but once it arrived, I understood why. It completely elevates the room. Highly recommended." },
    { id: 3, user: "Sarah L.", date: "Sep 15, 2024", rating: 4, title: "Beautiful but shipping took a while", content: "The product itself is stunning (5 stars), but shipping took about 5 days longer than expected. Worth the wait though." },
  ];

  if (!product) {
    return <div className="p-20 text-center">Product not found</div>;
  }

  // Related Products Logic
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id);
  const scrollProducts = [...relatedProducts, ...products.slice(0, 5)]; 

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
    toast.success(
        <span className="flex items-center gap-2">
            <ShoppingBag size={16} /> Added to cart
        </span>, 
        { style: { background: '#1C1C1B', color: '#fff' } }
    );
  };

  const checkDelivery = () => {
    if(pincode.length === 6) toast.success(`Delivery available to ${pincode}`);
    else toast.error("Please enter a valid 6-digit pincode");
  };

  const navigate = useNavigate();

  const scroll = (direction) => {
    if (scrollRef.current) {
        const { current } = scrollRef;
        const scrollAmount = 320;
        current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  const handleBuyNow = () => {
  // 1. Add item to cart first
  addToCart({ ...product, quantity });
  // 2. Navigate to checkout page
  navigate('/checkout');
};

  return (
    <div className="bg-[#FDFBF7] min-h-screen text-[#1C1C1B] font-sans">
      
      {/* Hide Scrollbar CSS */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* --- BREADCRUMBS --- */}
      <div className="container mx-auto px-6 py-6 border-b border-[#E6D4B9]/30">
          <p className="text-xs tracking-widest uppercase text-stone-500 font-medium">
             <Link to="/" className="hover:text-[#B08968] transition">Home</Link> / 
             <Link to="/products" className="hover:text-[#B08968] transition mx-1">{product.category}</Link> / 
             <span className="text-[#1C1C1B] ml-1 border-b border-[#1C1C1B]">{product.name}</span>
          </p>
      </div>

      <div className="container mx-auto px-6 py-10 pb-20">
        {/* --- MAIN PRODUCT GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-24">
          
          {/* LEFT: IMAGES */}
          <div className="lg:col-span-7">
            <div className="sticky top-24 space-y-6">
                <div className="relative bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-[#E6D4B9]/20 border border-white">
                    <div className="absolute top-6 left-6 z-10">
                        <span className="bg-[#B08968] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Best Seller</span>
                    </div>
                    <div className="absolute top-6 right-6 z-10 flex flex-col gap-3">
                        <button className="bg-white/80 backdrop-blur p-3 rounded-full hover:bg-[#1C1C1B] hover:text-white transition shadow-sm"><Heart size={20} /></button>
                        <button className="bg-white/80 backdrop-blur p-3 rounded-full hover:bg-[#1C1C1B] hover:text-white transition shadow-sm"><Share2 size={20} /></button>
                    </div>
                    <div className="aspect-[4/5] md:aspect-square flex items-center justify-center p-8 bg-[#F5F5F0]">
                         <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain mix-blend-multiply hover:scale-105 transition duration-700 ease-in-out" />
                    </div>
                </div>
            </div>
          </div>

          {/* RIGHT: DETAILS */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4 border-b border-[#E6D4B9]/30 pb-8">
                <div className="flex items-center gap-2 text-[#B08968]">
                    <div className="flex text-[#B08968]">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                        ))}
                    </div>
                    <span className="text-xs font-bold tracking-widest uppercase text-stone-400 mt-0.5">{product.rating} (450 Reviews)</span>
                </div>
                <h1 className="text-4xl lg:text-5xl font-serif text-[#1C1C1B] leading-tight">{product.name}</h1>
                <div className="flex items-baseline gap-4">
                    <span className="text-3xl font-light text-[#1C1C1B]">${product.price}</span>
                    <span className="text-xl text-stone-400 line-through decoration-1">${(product.price * 1.25).toFixed(0)}</span>
                </div>
                <p className="text-stone-600 leading-relaxed font-light text-lg">
                    {product.description || "Crafted with precision and designed for the modern lifestyle. This piece combines sustainable materials with timeless aesthetics."}
                </p>
            </div>

            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex items-center border border-[#E6D4B9] rounded-full px-4 py-3 w-fit">
                        <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="hover:text-[#B08968]"><Minus size={16}/></button>
                        <span className="w-12 text-center font-bold">{quantity}</span>
                        <button onClick={() => setQuantity(q => q + 1)} className="hover:text-[#B08968]"><Plus size={16}/></button>
                    </div>
                    <div className="flex-1 border-b border-[#E6D4B9] pb-1 flex items-center justify-between">
                         <input type="text" placeholder="Check Delivery Pincode" className="bg-transparent outline-none w-full text-[#1C1C1B]" value={pincode} onChange={(e) => setPincode(e.target.value)} maxLength={6} />
                         <button onClick={checkDelivery} className="text-xs font-bold text-[#B08968] uppercase tracking-widest hover:text-[#1C1C1B]">Check</button>
                    </div>
                </div>

                <div className="flex gap-4 pt-4">
                    <button onClick={handleAddToCart} className="flex-1 bg-[#1C1C1B] text-[#E6D4B9] py-4 rounded-full font-bold hover:bg-stone-800 transition shadow-xl flex items-center justify-center gap-2 group">
                        <span>Add to Cart</span>
                        <ShoppingBag size={18} className="group-hover:-translate-y-1 transition duration-300" />
                    </button>
                    <button 
    onClick={handleBuyNow} // Added onClick handler
    className="flex-1 border border-[#1C1C1B] text-[#1C1C1B] py-4 rounded-full font-bold hover:bg-[#1C1C1B] hover:text-white transition"
>
    Buy Now
</button>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-6">
                    <div className="flex items-center gap-3 text-sm text-stone-600"><Truck size={20} className="text-[#B08968]"/><span>Free Shipping  $50</span></div>
                    <div className="flex items-center gap-3 text-sm text-stone-600"><ShieldCheck size={20} className="text-[#B08968]"/><span>2 Year Warranty</span></div>
                </div>
            </div>
          </div>
        </div>

        {/* --- SECTION 2: PRODUCT DNA / FEATURES --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-16 border-t border-[#E6D4B9]/30">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition text-center space-y-4">
                <div className="w-12 h-12 bg-[#FDFBF7] rounded-full flex items-center justify-center mx-auto text-[#B08968]">
                    <Leaf size={24} />
                </div>
                <h3 className="font-serif text-xl">Sustainably Sourced</h3>
                <p className="text-sm text-stone-500 leading-relaxed">We partner with ethical suppliers to ensure every material is harvested responsibly with minimal environmental impact.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition text-center space-y-4">
                <div className="w-12 h-12 bg-[#FDFBF7] rounded-full flex items-center justify-center mx-auto text-[#B08968]">
                    <PenTool size={24} />
                </div>
                <h3 className="font-serif text-xl">Artisan Craftsmanship</h3>
                <p className="text-sm text-stone-500 leading-relaxed">Each piece is hand-finished by master artisans, ensuring a unique character and superior durability.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition text-center space-y-4">
                <div className="w-12 h-12 bg-[#FDFBF7] rounded-full flex items-center justify-center mx-auto text-[#B08968]">
                    <Droplets size={24} />
                </div>
                <h3 className="font-serif text-xl">Pure Materials</h3>
                <p className="text-sm text-stone-500 leading-relaxed">Free from harmful chemicals and synthetic additives. Safe for you, your home, and the planet.</p>
            </div>
        </div>

        {/* --- SECTION 3: VISUAL STORY BANNER --- */}
        <div className="relative w-full h-[400px] md:h-[500px] rounded-[2rem] overflow-hidden mb-24">
            <img 
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80" 
                alt="Lifestyle" 
                className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center text-center p-6">
                <div className="max-w-2xl space-y-6">
                    <span className="text-[#E6D4B9] text-xs font-bold tracking-[0.2em] uppercase">The Philosophy</span>
                    <h2 className="text-4xl md:text-6xl font-serif text-white">Designed for Rituals</h2>
                    <p className="text-white/90 text-lg font-light">
                        "We believe that the objects we surround ourselves with shape our daily lives. 
                        This product was created to bring a moment of calm and beauty to your routine."
                    </p>
                </div>
            </div>
        </div>

        {/* --- SECTION 4: REVIEWS --- */}
        <div className="mb-24 scroll-mt-24" id="reviews">
            <div className="flex flex-col md:flex-row items-end justify-between mb-10 border-b border-[#E6D4B9]/30 pb-6">
                <div>
                    <h2 className="text-3xl font-serif text-[#1C1C1B] mb-2">Customer Reviews</h2>
                    <div className="flex items-center gap-2">
                        <span className="text-4xl font-bold text-[#1C1C1B]">4.9</span>
                        <div className="space-y-1">
                             <div className="flex text-[#B08968]">
                                <Star size={16} fill="currentColor"/>
                                <Star size={16} fill="currentColor"/>
                                <Star size={16} fill="currentColor"/>
                                <Star size={16} fill="currentColor"/>
                                <Star size={16} fill="currentColor"/>
                             </div>
                             <p className="text-xs text-stone-500">Based on 45 verified reviews</p>
                        </div>
                    </div>
                </div>
                <button className="bg-[#1C1C1B] text-white px-8 py-3 rounded-full text-sm font-bold mt-4 md:mt-0 hover:bg-[#B08968] transition">
                    Write a Review
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                {/* Rating Breakdown */}
                <div className="md:col-span-4 space-y-3">
                    {[5, 4, 3, 2, 1].map((num) => (
                        <div key={num} className="flex items-center gap-3 text-sm">
                            <span className="w-3 font-bold">{num}</span>
                            <Star size={12} className="text-stone-400"/>
                            <div className="flex-1 h-2 bg-stone-200 rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-[#1C1C1B]" 
                                    style={{ width: num === 5 ? '80%' : num === 4 ? '15%' : '5%' }}
                                ></div>
                            </div>
                            <span className="w-8 text-right text-stone-500 text-xs">{num === 5 ? '80%' : num === 4 ? '15%' : '5%'}</span>
                        </div>
                    ))}
                </div>

                {/* Reviews List */}
                <div className="md:col-span-8 space-y-8">
                    {reviews.map((rev) => (
                        <div key={rev.id} className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-[#FDFBF7] rounded-full flex items-center justify-center text-[#B08968]">
                                        <User size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm">{rev.user}</h4>
                                        <div className="flex items-center gap-2 text-xs text-stone-400">
                                            <span>{rev.date}</span>
                                            <span className="flex items-center gap-1 text-green-600"><CheckCircle size={10}/> Verified Buyer</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex text-[#B08968]">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={12} fill={i < rev.rating ? "currentColor" : "none"} />
                                    ))}
                                </div>
                            </div>
                            <h5 className="font-serif font-bold text-lg mb-2">{rev.title}</h5>
                            <p className="text-stone-600 text-sm leading-relaxed mb-4">{rev.content}</p>
                            <button className="flex items-center gap-2 text-xs font-bold text-stone-400 hover:text-[#1C1C1B] transition">
                                <ThumbsUp size={14} /> Helpful?
                            </button>
                        </div>
                    ))}
                    <button className="w-full py-3 border border-[#1C1C1B]/20 text-[#1C1C1B] font-bold rounded-full hover:bg-[#1C1C1B] hover:text-white transition text-sm">
                        Load More Reviews
                    </button>
                </div>
            </div>
        </div>

        {/* --- SECTION 5: RELATED PRODUCTS --- */}
        <div className="relative group">
            <div className="flex items-end justify-between mb-10 px-2">
                <div>
                     <span className="text-[#B08968] font-bold tracking-widest text-xs uppercase mb-2 block">You Might Also Like</span>
                     <h2 className="text-3xl font-serif text-[#1C1C1B]">Completing the Look</h2>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => scroll('left')} className="w-12 h-12 rounded-full border border-[#1C1C1B]/20 flex items-center justify-center hover:bg-[#1C1C1B] hover:text-white transition"><ChevronLeft size={20} /></button>
                    <button onClick={() => scroll('right')} className="w-12 h-12 rounded-full border border-[#1C1C1B]/20 flex items-center justify-center hover:bg-[#1C1C1B] hover:text-white transition"><ChevronRight size={20} /></button>
                </div>
            </div>
            
            <div ref={scrollRef} className="flex overflow-x-auto gap-6 pb-12 px-1 no-scrollbar scroll-smooth">
                {scrollProducts.map((p, idx) => (
                    <Link to={`/product/${p.id}`} key={`${p.id}-${idx}`} className="flex-shrink-0 w-[280px] group/card">
                        <div className="relative h-[320px] bg-white rounded-2xl overflow-hidden mb-4 border border-[#E6D4B9]/20 shadow-sm transition duration-500 hover:shadow-xl">
                            <div className="absolute inset-0 bg-[#F5F5F0] mix-blend-multiply opacity-0 group-hover/card:opacity-100 transition duration-500"></div>
                            <img src={p.image} alt={p.name} className="w-full h-full object-cover object-center group-hover/card:scale-105 transition duration-700" />
                            <div className="absolute bottom-4 left-0 right-0 px-4 opacity-0 group-hover/card:opacity-100 translate-y-4 group-hover/card:translate-y-0 transition duration-500">
                                <button className="w-full bg-[#1C1C1B] text-white py-3 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">View Details <ArrowRight size={14}/></button>
                            </div>
                        </div>
                        <div className="space-y-1">
                             <h3 className="font-serif text-lg text-[#1C1C1B] group-hover/card:text-[#B08968] transition">{p.name}</h3>
                             <div className="flex items-center gap-2 text-sm">
                                <span className="font-bold">${p.price}</span>
                                <div className="w-1 h-1 bg-stone-300 rounded-full"></div>
                                <span className="text-stone-500 text-xs uppercase tracking-wide">{p.category}</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
}