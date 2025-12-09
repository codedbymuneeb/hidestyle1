import React from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const ProductCard = ({ product, index }) => {
    return (
        <div
            className="group relative"
            style={{ animationDelay: `${index * 100}ms` }}
        >
            <div className="aspect-[3/4] overflow-hidden rounded-xl bg-secondary mb-4 relative">
                <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button size="icon" className="rounded-full bg-white text-black hover:bg-white/90 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <Plus className="h-6 w-6" />
                    </Button>
                </div>
                {product.isNew && (
                    <span className="absolute top-3 left-3 bg-accent text-white text-xs font-bold px-2 py-1 rounded-full">
                        NEW
                    </span>
                )}
                {product.discount && (
                    <span className="absolute top-3 right-3 bg-destructive text-white text-xs font-bold px-2 py-1 rounded-full">
                        -{product.discount}%
                    </span>
                )}
            </div>
            <div>
                <p className="text-sm text-muted-foreground mb-1">{product.category}</p>
                <h3 className="font-display font-bold text-lg leading-tight mb-1 group-hover:text-accent transition-colors">
                    <Link to={`/product/${product.id}`}>
                        {product.name}
                    </Link>
                </h3>
                <p className="font-medium">${product.price}</p>
            </div>
        </div>
    );
};
