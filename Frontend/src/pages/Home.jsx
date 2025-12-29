import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { ArrowRight, Truck, ShieldCheck, Headphones, CreditCard } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  // Show only first 4 for trending, next 4 for new arrivals
  const trendingProducts = products.slice(0, 4);
  const newArrivals = products.slice(4, 8);

  return (
    <div className="min-h-screen">
      {/* Categories Bar */}
      <div className="bg-white border-b sticky top-[72px] z-40 shadow-sm overflow-x-auto no-scrollbar">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-start md:justify-center gap-6 md:gap-12 min-w-max">
            {categories.map((cat, index) => (
              <div 
                key={index} 
                onClick={() => navigate('/products')} // In a real app, pass query param ?category=...
                className="flex flex-col items-center gap-2 cursor-pointer group"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gray-50 flex items-center justify-center text-xl md:text-2xl border border-gray-200 group-hover:border-primary group-hover:shadow-md group-hover:bg-blue-50 transition duration-300">
                  {cat.icon}
                </div>
                <span className="text-xs font-medium text-gray-600 group-hover:text-primary transition">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-primary via-blue-600 to-indigo-800 text-white py-12 md:py-24 relative overflow-hidden">
        {/* Background Decorative Circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="container mx-auto px-4 flex flex-col-reverse md:flex-row items-center gap-10 relative z-10">
          <div className="md:w-1/2 text-center md:text-left">
            <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block backdrop-blur-sm">New Collection 2025</span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Upgrade Your <br/>Lifestyle Today</h1>
            <p className="text-lg text-blue-100 mb-8 max-w-lg mx-auto md:mx-0">
              Discover the latest trends in electronics, fashion, and home essentials. Experience premium quality with free fast shipping.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button 
                onClick={() => navigate('/products')}
                className="bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition shadow-lg flex items-center justify-center gap-2"
              >
                Shop Now <ArrowRight size={20} />
              </button>
              <button 
                onClick={() => navigate('/products')}
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition flex items-center justify-center"
              >
                View Catalog
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img 
              src="https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80" 
              alt="Hero Device" 
              className="rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition duration-500 w-full max-w-md border-4 border-white/20"
            />
          </div>
        </div>
      </section>

      {/* Service Features (Why Choose Us) */}
      <section className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Truck, title: "Free Shipping", desc: "On all orders over $50" },
            { icon: ShieldCheck, title: "Secure Payment", desc: "100% protected payments" },
            { icon: Headphones, title: "24/7 Support", desc: "Dedicated support team" },
            { icon: CreditCard, title: "Money Back", desc: "30-day return policy" },
          ].map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-4 border rounded-xl bg-white hover:shadow-md transition">
              <feature.icon size={32} className="text-primary mb-3" />
              <h3 className="font-bold text-gray-800">{feature.title}</h3>
              <p className="text-xs text-gray-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Trending Now</h2>
            <p className="text-gray-500 mt-1">Top picks for this week</p>
          </div>
          <Link to="/products" className="text-primary font-semibold flex items-center gap-1 hover:underline">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="bg-gray-900 py-16 text-white my-10">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold mb-4">Summer Sale is Live!</h2>
            <p className="text-gray-400 mb-6 text-lg">Get up to <span className="text-yellow-400 font-bold">50% OFF</span> on selected electronics and fashion items. Limited time only.</p>
            <button 
              onClick={() => navigate('/products')}
              className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-bold hover:bg-yellow-500 transition"
            >
              Grab Deal
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center gap-4">
             {/* Decorative small images */}
             <div className="bg-white p-2 rounded-lg -rotate-6 transform translate-y-4">
                <img src={products[0].image} className="w-32 h-32 object-cover rounded" />
             </div>
             <div className="bg-white p-2 rounded-lg rotate-6">
                <img src={products[3].image} className="w-32 h-32 object-cover rounded" />
             </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">New Arrivals</h2>
            <p className="text-gray-500 mt-1">Fresh items just added</p>
          </div>
          <Link to="/products" className="text-primary font-semibold flex items-center gap-1 hover:underline">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto px-4 py-16 mb-10">
        <div className="bg-blue-50 rounded-2xl p-8 md:p-16 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Subscribe to our Newsletter</h2>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto">Join 10,000+ subscribers and get exclusive coupons, early access to sales, and product updates.</p>
            <form className="max-w-md mx-auto flex gap-2">
                <input type="email" placeholder="Enter your email" className="flex-1 p-3 rounded-lg border focus:outline-primary" required />
                <button type="submit" className="bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition">
                    Subscribe
                </button>
            </form>
        </div>
      </section>
    </div>
  );
}