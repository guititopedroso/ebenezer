import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, X, ZoomIn } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

const categories = ["Todos", "Cortes", "Barba", "Antes e depois"];

export default function Gallery() {
  const [filter, setFilter] = useState("Todos");
  const [selectedImg, setSelectedImg] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGallery() {
      try {
        const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const fetched = [];
        querySnapshot.forEach(doc => {
          fetched.push({ id: doc.id, ...doc.data() });
        });
        
        setGalleryImages(fetched);
      } catch (error) {
        console.error("Erro ao buscar galeria:", error);
      } finally {
        setLoading(false);
      }
    }
    
    fetchGallery();
  }, []);

  const filteredImages = filter === "Todos" ? galleryImages : galleryImages.filter(img => img.category === filter);

  return (
    <div className="min-h-screen py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6"><span className="text-gradient">Galeria</span> de Trabalhos</h1>
          <p className="text-lg text-gray-400 mb-8">
            Inspira-te nos nossos trabalhos mais recentes. Acompanha também o nosso Instagram para mais novidades.
          </p>
          <a href="https://www.instagram.com/ebenezerbarbearia.pt/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-[#E1306C]/10 text-[#E1306C] hover:bg-[#E1306C]/20 border border-[#E1306C]/20 rounded-full transition-colors font-medium">
            <Instagram className="w-5 h-5" /> @ebenezerbarbearia.pt
          </a>
        </motion.div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat 
                  ? 'bg-gold-500 text-dark-900 shadow-[0_0_15px_rgba(212,175,55,0.4)]' 
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={img.id}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-dark-800"
                onClick={() => setSelectedImg(img)}
              >
                <img src={img.url} alt={img.caption} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-linear-to-t from-dark-900/90 via-dark-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-400 mb-1">{img.category}</span>
                  <h3 className="text-white font-medium text-lg flex items-center justify-between">
                    {img.caption}
                    <ZoomIn className="w-5 h-5 text-white/70" />
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center bg-dark-950/95 backdrop-blur-sm p-4"
            onClick={() => setSelectedImg(null)}
          >
            <button className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors">
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-[85vh] rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedImg.url} alt={selectedImg.caption} className="w-full h-full object-contain bg-black" />
              <div className="absolute bottom-0 inset-x-0 bg-linear-to-t from-black/80 to-transparent p-6 text-center">
                <span className="text-gold-400 text-sm font-bold uppercase tracking-widest">{selectedImg.category}</span>
                <p className="text-white text-xl mt-1">{selectedImg.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
