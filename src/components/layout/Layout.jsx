import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Layout = ({ children }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen flex flex-col font-sans">
            {/* Navigation */}
            <nav
                className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
                    }`}
            >
                <div className="container mx-auto px-4 flex items-center justify-between">
                    <Link to="/" className="text-2xl font-display font-bold tracking-tighter">
                        RAVITY<span className="text-accent">.STORE</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/" className="text-sm font-medium hover:text-accent transition-colors">Home</Link>
                        <Link to="/shop" className="text-sm font-medium hover:text-accent transition-colors">Shop</Link>
                        <Link to="/collections" className="text-sm font-medium hover:text-accent transition-colors">Collections</Link>
                        <Link to="/about" className="text-sm font-medium hover:text-accent transition-colors">About</Link>
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        <Button variant="ghost" size="icon">
                            <Search className="h-5 w-5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="relative">
                            <ShoppingBag className="h-5 w-5" />
                            <span className="absolute top-0 right-0 h-2 w-2 bg-accent rounded-full"></span>
                        </Button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden p-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="absolute top-full left-0 w-full bg-background border-b border-border md:hidden p-4 flex flex-col gap-4 animate-accordion-down">
                        <Link to="/" className="text-lg font-medium p-2">Home</Link>
                        <Link to="/shop" className="text-lg font-medium p-2">Shop</Link>
                        <Link to="/collections" className="text-lg font-medium p-2">Collections</Link>
                        <Link to="/about" className="text-lg font-medium p-2">About</Link>
                    </div>
                )}
            </nav>

            {/* Main Content */}
            <main className="flex-grow">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-secondary py-12 border-t border-border">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <h3 className="font-display font-bold text-xl mb-4">RAVITY</h3>
                            <p className="text-muted-foreground text-sm">
                                Redefining modern streetwear with premium quality and sustainable practices.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Shop</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><Link to="/shop">All Products</Link></li>
                                <li><Link to="/new">New Arrivals</Link></li>
                                <li><Link to="/sale">Sale</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Support</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><Link to="/faq">FAQ</Link></li>
                                <li><Link to="/shipping">Shipping</Link></li>
                                <li><Link to="/returns">Returns</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Connect</h4>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li><a href="#">Instagram</a></li>
                                <li><a href="#">Twitter</a></li>
                                <li><a href="#">Facebook</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="text-center text-sm text-muted-foreground pt-8 border-t border-border/50">
                        © 2024 Ravity Store. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};
