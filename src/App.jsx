import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Gamepad2, TrendingUp, TrendingDown, ImageOff } from 'lucide-react';
import gamesData from './data.json';
import './App.css'; // Vite default

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('name-asc');

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set();
    gamesData.forEach(game => {
      game.categories.forEach(c => cats.add(c));
    });
    return ['All', ...Array.from(cats)].sort();
  }, []);

  // Filter and sort games
  const filteredGames = useMemo(() => {
    return gamesData
      .filter(game => {
        const matchesSearch = game.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || game.categories.includes(selectedCategory);
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortOrder === 'name-asc') return a.name.localeCompare(b.name);
        if (sortOrder === 'name-desc') return b.name.localeCompare(a.name);
        if (sortOrder === 'price-asc') return a.price - b.price;
        if (sortOrder === 'price-desc') return b.price - a.price;
        return 0;
      });
  }, [searchTerm, selectedCategory, sortOrder]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-200">
      {/* Premium Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 shadow-sm py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 rounded-xl shadow-lg shadow-blue-500/30">
                <Gamepad2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
                  Wii Collection Vault
                </h1>
                <p className="text-sm text-slate-500 font-medium">Discover 390 premium titles</p>
              </div>
            </div>

            {/* Search and Sort */}
            <div className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                <input
                  type="text"
                  placeholder="Search titles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full sm:w-64 pl-10 pr-4 py-2.5 bg-slate-100 border-transparent rounded-xl text-slate-700 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
                />
              </div>

              <div className="relative group flex items-center bg-slate-100 rounded-xl px-2 focus-within:ring-2 focus-within:ring-blue-200 focus-within:bg-white transition-all">
                <Filter className="w-5 h-5 text-slate-400 ml-2" />
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="appearance-none bg-transparent py-2.5 pl-2 pr-8 text-slate-700 outline-none w-full cursor-pointer"
                >
                  <option value="name-asc">A to Z</option>
                  <option value="name-desc">Z to A</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="mt-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`snap-start whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-105'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {filteredGames.length === 0 ? (
          <div className="text-center py-20">
            <Gamepad2 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-700">No games found</h2>
            <p className="text-slate-500 mt-2">Try adjusting your filters or search term.</p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
          >
            <AnimatePresence>
              {filteredGames.map((game, idx) => (
                <motion.div
                  key={game.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.3, delay: idx < 20 ? idx * 0.03 : 0 }}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full cursor-pointer"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[3/4] bg-slate-100 overflow-hidden isolate">
                    <img
                      src={game.image}
                      alt={game.name}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-slate-200 hidden flex-col items-center justify-center text-slate-400">
                      <ImageOff className="w-10 h-10 mb-2 opacity-50" />
                      <span className="text-xs font-medium">No Cover</span>
                    </div>
                    {/* Price Badge */}
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-slate-900 font-bold px-3 py-1 rounded-full text-sm shadow-md flex items-center gap-1 z-10 transition-transform group-hover:scale-105">
                      €{game.price.toFixed(2)}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="font-bold text-slate-800 leading-tight mb-2 line-clamp-2 transition-colors group-hover:text-blue-600">
                      {game.name}
                    </h3>

                    <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                      {game.categories.slice(0, 2).map(cat => (
                        <span key={cat} className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-slate-100 text-slate-500 rounded-md">
                          {cat}
                        </span>
                      ))}
                      {game.categories.length > 2 && (
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-slate-100 text-slate-500 rounded-md">
                          +{game.categories.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>
    </div>
  );
}

export default App;
