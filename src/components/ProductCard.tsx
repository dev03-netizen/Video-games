import { motion } from 'motion/react';
import { Product } from '../types';
import { ShoppingCart, Eye } from 'lucide-react';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onSelect: (product: Product) => void;
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      id={`product-card-${product.id}`}
      className="group relative bg-secondary border border-border rounded-2xl overflow-hidden p-1 transition-all duration-300 hover:border-accent/50"
    >
      <div className="aspect-[4/3] overflow-hidden bg-primary/50 relative rounded-xl">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-primary/80 backdrop-blur-md text-[10px] text-accent-light font-bold uppercase tracking-widest px-2.5 py-1 rounded-md border border-accent/20">
            {product.category}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-accent-light transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-muted line-clamp-2 mb-6 font-medium">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="text-[10px] text-muted font-bold uppercase tracking-wider">Preço Final</span>
            <p className="text-xl font-black text-accent-light">
              R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          </div>
          
          <button
            id={`btn-view-${product.id}`}
            onClick={() => onSelect(product)}
            className="w-10 h-10 flex items-center justify-center bg-primary border border-border text-slate-400 hover:text-white hover:border-accent rounded-xl transition-all duration-300"
          >
            <Eye size={18} />
          </button>
        </div>
      </div>
      
      <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-t from-secondary via-secondary to-transparent">
        <button
          onClick={() => onSelect(product)}
          className="w-full py-3 bg-accent text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-accent-hover transition-colors shadow-lg shadow-accent/20"
        >
          <ShoppingCart size={16} />
          Detalhes do Produto
        </button>
      </div>
    </motion.div>
  );
}
