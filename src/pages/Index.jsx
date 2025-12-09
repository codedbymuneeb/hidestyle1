import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, RefreshCw, Download, Star } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { products } from '@/data/products';

const Index = () => {
    const featuredProducts = products.slice(0, 4);
    const newArrivals = products.filter(p => p.isNew);
    const bestSellers = products.filter(p => p.isBestSeller);

    return (
        <Layout>
            {/* Hero Section - Full Screen & Cinematic */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* Background Image with Parallax-like feel */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1920&q=80"
                        alt="Hero Background"
                        className="w-full h-full object-cover scale-105 animate-slow-zoom"
                    />
                    {/* Advanced Gradient Overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-90" />
                    <div className="absolute inset-0 bg-black/20" />
                </div>

                {/* Hero Content */}
                <div className="container relative z-10 px-4 text-center mx-auto">
                    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
                        <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent text-sm font-medium tracking-wider mb-4 border border-accent/20 backdrop-blur-sm">
                            NEW COLLECTION 2024
                        </span>
                        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-foreground leading-none drop-shadow-2xl">
                            REDEFINE <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">YOUR STYLE</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            Premium streetwear designed for the bold. Experience the perfect fusion of comfort, durability, and high fashion.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
                            <Button asChild size="xl" className="h-14 px-10 text-lg rounded-full shadow-lg shadow-accent/20 hover:shadow-accent/40 transition-all hover:scale-105">
                                <Link to="/shop">
                                    Shop Collection <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="xl" className="h-14 px-10 text-lg rounded-full border-2 hover:bg-background/50 backdrop-blur-md transition-all hover:scale-105">
                                <Link to="/about">Explore Story</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section - Glass Cards */}
            <section className="py-24 relative overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: Truck, title: "Global Shipping", desc: "Free delivery on orders over $150" },
                            { icon: RefreshCw, title: "Easy Returns", desc: "Hassle-free 30-day return policy" },
                            { icon: Shield, title: "Secure Checkout", desc: "Bank-grade encryption payment" }
                        ].map((feature, idx) => (
                            <div key={idx} className="group p-8 rounded-2xl bg-secondary/30 border border-border/50 hover:border-accent/50 hover:bg-secondary/50 transition-all duration-300 hover:-translate-y-2">
                                <div className="w-14 h-14 bg-background rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300 text-accent">
                                    <feature.icon className="h-7 w-7" />
                                </div>
                                <h3 className="font-display text-xl font-bold mb-2">{feature.title}</h3>
                                <p className="text-muted-foreground">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products - Modern Grid */}
            <section className="py-24 bg-gradient-to-b from-transparent to-secondary/20">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                        <div>
                            <h2 className="font-display text-5xl md:text-6xl font-bold mb-4 tracking-tight">Trending Now</h2>
                            <p className="text-lg text-muted-foreground max-w-md">Curated selection of this season's most wanted pieces.</p>
                        </div>
                        <Link to="/shop" className="group flex items-center gap-2 text-lg font-medium hover:text-accent transition-colors">
                            View Full Collection
                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredProducts.map((product, index) => (
                            <div key={product.id} className="group hover:-translate-y-2 transition-transform duration-500">
                                <ProductCard product={product} index={index} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Promotional Banner - High Contrast */}
            <section className="py-32 bg-foreground text-background relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="container mx-auto px-4 text-center relative z-10">
                    <span className="inline-block text-accent font-bold tracking-[0.2em] mb-6 animate-pulse">LIMITED TIME OFFER</span>
                    <h2 className="font-display text-6xl md:text-8xl font-black mb-8 leading-none">
                        MID-SEASON <br />
                        <span className="text-accent">MADNESS</span>
                    </h2>
                    <p className="text-2xl text-background/80 mb-12 max-w-2xl mx-auto font-light">
                        Upgrade your wardrobe with up to 40% off on selected premium styles.
                    </p>
                    <Button asChild size="xl" className="h-16 px-12 text-xl bg-background text-foreground hover:bg-white/90 rounded-full transition-transform hover:scale-105">
                        <Link to="/shop">Access Sale</Link>
                    </Button>
                </div>
            </section>

            {/* New Arrivals */}
            {newArrivals.length > 0 && (
                <section className="py-24">
                    <div className="container mx-auto px-4">
                        <div className="mb-16 text-center">
                            <h2 className="font-display text-5xl md:text-6xl font-bold mb-4">Just Dropped</h2>
                            <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {newArrivals.map((product, index) => (
                                <ProductCard key={product.id} product={product} index={index} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Newsletter - Minimalist */}
            <section className="py-24 border-t border-border">
                <div className="container mx-auto px-4">
                    <div className="bg-secondary/30 rounded-3xl p-8 md:p-16 text-center max-w-5xl mx-auto relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent"></div>
                        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Join The Inner Circle</h2>
                        <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
                            Be the first to know about exclusive drops, secret sales, and style inspiration.
                        </p>
                        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="flex-1 px-6 py-4 rounded-full border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                            />
                            <Button type="submit" size="lg" className="rounded-full px-8 py-6 text-lg">
                                Subscribe
                            </Button>
                        </form>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default Index;
