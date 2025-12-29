import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { 
  Star, ShoppingCart, Tag, Award, ThumbsUp, ThumbsDown, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [pincode, setPincode] = useState('');
  const scrollRef = useRef(null);

 useEffect(() => {
    // scroll to top smoothly when ID changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);
  
  // Find product
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <div className="p-10 text-center">Product not found</div>;
  }

  // Mock Reviews Data
  const reviews = [
    { id: 1, user: "John Doe", rating: 5, comment: "Absolutely love this product!", date: "Oct 12, 2024", likes: 12 },
    { id: 2, user: "Sarah Smith", rating: 4, comment: "Good value for money.", date: "Sep 28, 2024", likes: 5 },
  ];

  // Related Products Logic
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id);
  // Duplicate for scrolling demo
  const scrollProducts = [...relatedProducts, ...products.slice(0, 8)]; 

  const handleAddToCart = () => {
    addToCart(product);
    toast.success("Added to cart!");
  };

  const checkDelivery = () => {
    if(pincode.length === 6) toast.success(`Delivery available to ${pincode}`);
    else toast.error("Please enter a valid 6-digit pincode");
  };

  // --- SCROLL FUNCTIONS ---
  const scroll = (direction) => {
    if (scrollRef.current) {
        const { current } = scrollRef;
        const scrollAmount = 300; // Pixel amount to scroll
        if (direction === 'left') {
            current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        } else {
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    }
  };

  return (
    <div className="bg-white min-h-screen pb-10">
      {/* Hide Scrollbar CSS */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `}</style>

      <div className="container mx-auto px-4 py-6">
        
        {/* --- TOP SECTION (Images & Details) --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Left: Sticky Image */}
          <div className="md:col-span-5 relative">
            <div className="sticky top-24 border border-gray-100 rounded-xl p-4 bg-white shadow-sm">
                <div className="relative w-full aspect-square flex items-center justify-center mb-4">
                     <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain" />
                </div>
                <div className="flex gap-4">
                    <button onClick={handleAddToCart} className="flex-1 bg-yellow-500 text-white py-4 font-bold shadow-md hover:bg-yellow-600 transition flex justify-center gap-2">
                        <ShoppingCart size={20} /> ADD TO CART
                    </button>
                    <button className="flex-1 bg-orange-600 text-white py-4 font-bold shadow-md hover:bg-orange-700 transition">
                         ⚡ BUY NOW
                    </button>
                </div>
            </div>
          </div>

          {/* Right: Info */}
          <div className="md:col-span-7 space-y-6">
            <div>
                <p className="text-xs text-gray-500 mb-2">Home / {product.category} / {product.name}</p>
                <h1 className="text-2xl font-medium text-gray-800">{product.name}</h1>
                <div className="flex items-center gap-4 mt-2">
                    <span className="flex items-center bg-green-600 text-white text-xs font-bold px-2 py-0.5 rounded-sm gap-1">
                        {product.rating} <Star size={10} fill="currentColor" />
                    </span>
                    <span className="text-gray-500 text-sm font-medium">2,845 Ratings & 450 Reviews</span>
                    <span className="ml-auto bg-blue-50 text-blue-600 px-2 py-1 text-xs rounded border border-blue-100 font-bold flex items-center gap-1">
                        <Award size={14}/> Assured Choice
                    </span>
                </div>
            </div>

            <div>
                <h2 className="text-3xl font-bold">
                    ${product.price} <span className="text-lg text-gray-500 font-normal line-through ml-2">${(product.price * 1.25).toFixed(2)}</span> 
                    <span className="text-green-600 text-lg font-bold ml-2">25% off</span>
                </h2>
            </div>

            {/* Offers */}
            <div className="space-y-2">
                <h3 className="font-bold text-sm">Available offers</h3>
                <div className="flex items-start gap-2 text-sm text-gray-700">
                    <Tag size={16} className="text-green-600 mt-1 flex-shrink-0" />
                    <p><span className="font-bold">Bank Offer:</span> 5% Unlimited Cashback on Flipkart Axis Bank Credit Card</p>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-700">
                    <Tag size={16} className="text-green-600 mt-1 flex-shrink-0" />
                    <p><span className="font-bold">Partner Offer:</span> Sign up for Flipkart Pay Later and get Flipkart Gift Card worth up to ₹500*</p>
                </div>
            </div>

            {/* Delivery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-y border-gray-100 py-4">
                <div className="flex gap-4">
                    <span className="text-gray-400 text-sm font-medium w-24">Delivery</span>
                    <div className="flex flex-col gap-2">
                         <div className="flex border-b border-primary w-fit pb-1">
                             <input type="text" placeholder="Enter Pincode" className="outline-none text-sm w-32" value={pincode} onChange={(e) => setPincode(e.target.value)} maxLength={6} />
                             <button onClick={checkDelivery} className="text-primary font-bold text-sm">Check</button>
                         </div>
                         <p className="text-xs text-gray-500">Delivery by <span className="font-bold text-black">Nov 25, Monday</span> | <span className="text-green-600">Free</span></p>
                    </div>
                </div>
                <div className="flex gap-4">
                     <span className="text-gray-400 text-sm font-medium w-24">Services</span>
                     <div className="flex flex-col gap-1">
                        <p className="text-sm">1 Year Warranty</p>
                        <p className="text-sm">7 Days Replacement</p>
                        <p className="text-sm">Cash on Delivery available</p>
                     </div>
                </div>
            </div>

            {/* Specs Table */}
            <div className="border border-gray-200 rounded-lg overflow-hidden mt-4">
                <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                    <h3 className="font-bold text-lg text-gray-800">Specifications</h3>
                </div>
                <div className="p-4 space-y-2">
                    <div className="flex"><span className="text-gray-500 text-sm w-1/3">In The Box</span><span className="text-sm font-medium">1 {product.name}, Warranty Card</span></div>
                    <div className="flex"><span className="text-gray-500 text-sm w-1/3">Model Number</span><span className="text-sm font-medium">XYZ-2025-GEN-5</span></div>
                    <div className="flex"><span className="text-gray-500 text-sm w-1/3">Color</span><span className="text-sm font-medium">Black</span></div>
                    <div className="flex"><span className="text-gray-500 text-sm w-1/3">Description</span><span className="text-sm font-medium">{product.description}</span></div>
                </div>
            </div>
          </div>
        </div>

        {/* --- RATINGS & REVIEWS --- */}
        <div className="border border-gray-200 rounded-lg p-6 mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Ratings & Reviews</h2>
            <div className="space-y-6">
                {reviews.map((rev) => (
                    <div key={rev.id} className="border-b border-gray-100 pb-4">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="bg-green-600 text-white text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1">
                                {rev.rating} <Star size={8} fill="white" />
                            </span>
                            <span className="font-bold text-sm text-gray-800">{rev.comment}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-400">
                            <span className="font-bold text-gray-500">{rev.user} <span className="font-normal text-gray-400 ml-1">Certified Buyer</span></span>
                            <div className="flex items-center gap-4">
                                <button className="flex items-center gap-1 hover:text-black"><ThumbsUp size={14}/> {rev.likes}</button>
                                <button className="flex items-center gap-1 hover:text-black"><ThumbsDown size={14}/> 0</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* --- RELATED PRODUCTS (SCROLLABLE) --- */}
        <div className="mt-8 relative group">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-800 px-1">Similar Products</h2>
            </div>
            
            <div className="relative">
                {/* Left Button - Hidden on mobile, Flex on desktop */}
                <button 
                    onClick={() => scroll('left')}
                    className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -ml-4 z-10 bg-white shadow-[0_0_10px_rgba(0,0,0,0.1)] border border-gray-200 rounded-full w-10 h-10 items-center justify-center hover:scale-110 transition text-gray-700"
                >
                    <ChevronLeft size={24} />
                </button>

                {/* Right Button - Hidden on mobile, Flex on desktop */}
                <button 
                    onClick={() => scroll('right')}
                    className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 -mr-4 z-10 bg-white shadow-[0_0_10px_rgba(0,0,0,0.1)] border border-gray-200 rounded-full w-10 h-10 items-center justify-center hover:scale-110 transition text-gray-700"
                >
                    <ChevronRight size={24} />
                </button>

                {/* Scroll Container */}
                <div 
                    ref={scrollRef}
                    className="flex overflow-x-auto gap-4 pb-4 px-1 no-scrollbar scroll-smooth"
                >
                    {scrollProducts.map((p, idx) => (
                        <Link 
                            to={`/product/${p.id}`} 
                            key={`${p.id}-${idx}`} 
                            className="flex-shrink-0 w-[160px] md:w-[220px] border border-gray-200 bg-white p-3 rounded-lg hover:shadow-lg transition flex flex-col items-center text-center group h-full"
                        >
                            <div className="h-32 w-full mb-3 overflow-hidden rounded bg-gray-50 p-2 relative">
                                <img 
                                    src={p.image} 
                                    alt={p.name} 
                                    className="w-full h-full object-contain group-hover:scale-105 transition duration-300" 
                                />
                            </div>
                            
                            <h3 className="text-sm font-medium text-gray-700 line-clamp-2 mb-1 group-hover:text-primary h-10">
                                {p.name}
                            </h3>
                            
                            <div className="flex items-center justify-center gap-1 mb-2">
                                <span className="bg-green-600 text-white text-[10px] px-1.5 rounded flex items-center">
                                    {p.rating} <Star size={8} fill="white" className="ml-0.5"/>
                                </span>
                                <span className="text-xs text-gray-400">({Math.floor(Math.random() * 500)})</span>
                            </div>

                            <div className="mt-auto w-full pt-2 border-t border-gray-50">
                                <div className="flex items-center justify-center gap-2">
                                    <span className="font-bold text-gray-900">${p.price}</span>
                                    <span className="text-xs text-gray-400 line-through">${(p.price * 1.2).toFixed(0)}</span>
                                </div>
                                <span className="text-green-600 text-xs font-bold block mt-1">20% Off</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>

      </div>
    </div>
  );
}