import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom'; 
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { Search, X } from 'lucide-react';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchParams, setSearchParams] = useSearchParams(); 
  
  // Get search term from URL
  const searchTerm = searchParams.get('search') || '';

  // Scroll to top when search or category changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedCategory, searchTerm]);

  // --- ADVANCED FILTER LOGIC ---
  const filteredProducts = products.filter(product => {
    // 1. Filter by Category Tab
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    
    // 2. Filter by Search Query (Multi-word & Multi-field)
    if (!searchTerm) return matchesCategory;

    const searchLower = searchTerm.toLowerCase().trim();
    const searchWords = searchLower.split(" ").filter(word => word.length > 0);

    // Create a giant string of all product data to search against
    const productDataString = `
        ${product.name.toLowerCase()} 
        ${product.category.toLowerCase()} 
        ${product.price.toString()} 
        ${product.description ? product.description.toLowerCase() : ''}
    `;

    // Check if EVERY word in the search query exists in the product data
    const matchesSearch = searchWords.every(word => productDataString.includes(word));
    
    return matchesCategory && matchesSearch;
  });

  // Helper to clear search
  const clearSearch = () => {
    setSearchParams({}); // Clears URL params
  };

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      
      {/* Page Title & Search Status */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-[#1C1C1B] font-serif mb-2">
            {selectedCategory === 'All' ? 'Our Collection' : selectedCategory}
        </h1>
        
        {searchTerm && (
            <div className="inline-flex items-center gap-2 bg-stone-100 px-4 py-1.5 rounded-full text-sm text-stone-600 animate-fadeIn">
                <span>Results for: <strong>"{searchTerm}"</strong></span>
                <button onClick={clearSearch} className="hover:text-red-500 transition"><X size={14}/></button>
            </div>
        )}
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        <button 
          onClick={() => setSelectedCategory('All')}
          className={`px-6 py-2 rounded-full border transition font-medium text-sm tracking-wide ${selectedCategory === 'All' ? 'bg-[#1C1C1B] text-[#E6D4B9] border-[#1C1C1B]' : 'bg-white text-gray-600 hover:bg-gray-50 border-gray-200'}`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button 
            key={cat.name}
            onClick={() => setSelectedCategory(cat.name)}
            className={`px-6 py-2 rounded-full border transition font-medium text-sm tracking-wide ${selectedCategory === cat.name ? 'bg-[#1C1C1B] text-[#E6D4B9] border-[#1C1C1B]' : 'bg-white text-gray-600 hover:bg-gray-50 border-gray-200'}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
               <ProductCard key={product.id} product={product} />
            ))}
        </div>
      ) : (
        // Empty State
        <div className="flex flex-col items-center justify-center py-20 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
                <Search size={32} className="text-stone-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No products found</h3>
            <p className="text-gray-500 max-w-md mx-auto">
                We couldn't find any items matching <strong>"{searchTerm}"</strong> in the <strong>{selectedCategory}</strong> category.
            </p>
            <button 
                onClick={() => { setSelectedCategory('All'); clearSearch(); }} 
                className="mt-6 text-[#B08968] font-bold underline hover:text-stone-800 transition"
            >
                Clear filters & View all
            </button>
        </div>
      )}
    </div>
  );
}