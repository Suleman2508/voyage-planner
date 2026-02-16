import { Link } from "wouter";
import { ArrowRight, Globe, Shield, CreditCard, Star } from "lucide-react";
import { motion } from "framer-motion";
import { usePackages } from "@/hooks/use-packages";
import { PackageCard } from "@/components/packages/PackageCard";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: packages, isLoading } = usePackages();

  // Featured packages - take first 3
  const featuredPackages = packages?.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        {/* Unsplash image of tropical beach paradise */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=2068&auto=format&fit=crop')` 
          }}
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        </div>

        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight">
              Discover Your Next <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-200 to-white">
                Great Adventure
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
              Explore breathtaking destinations, book unforgettable experiences, and create memories that last a lifetime with our premium travel packages.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/packages">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all">
                  Explore Packages
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all text-center"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6 text-primary">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3">Global Destinations</h3>
              <p className="text-muted-foreground">Access to exclusive locations across 50+ countries worldwide.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all text-center"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6 text-primary">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3">Secure Booking</h3>
              <p className="text-muted-foreground">Your payments and personal data are protected by industry standards.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-card p-8 rounded-2xl border shadow-sm hover:shadow-md transition-all text-center"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6 text-primary">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3">Best Price Guarantee</h3>
              <p className="text-muted-foreground">We match prices so you get the best deal on your dream vacation.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-24 bg-background">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Popular Destinations</h2>
              <p className="text-muted-foreground text-lg">Curated packages loved by our travelers.</p>
            </div>
            <Link href="/packages">
              <Button variant="outline" className="hidden md:flex group">
                View All Packages
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoading ? (
              Array(3).fill(0).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-[250px] w-full rounded-2xl" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))
            ) : featuredPackages && featuredPackages.length > 0 ? (
              featuredPackages.map((pkg, i) => (
                <PackageCard key={pkg.id} pkg={pkg} index={i} />
              ))
            ) : (
              <div className="col-span-full text-center py-12 bg-muted/20 rounded-2xl">
                <p className="text-muted-foreground">No packages available at the moment.</p>
              </div>
            )}
          </div>

          <div className="mt-8 md:hidden">
            <Link href="/packages">
              <Button variant="outline" className="w-full">
                View All Packages
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <span className="font-display font-bold text-2xl mb-4 block">Wanderlust.co</span>
              <p className="text-gray-400 max-w-sm">
                Making travel dreams a reality since 2024. We specialize in creating unique, 
                unforgettable experiences across the globe.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/packages" className="hover:text-white transition-colors">Packages</Link></li>
                <li><Link href="/bookings" className="hover:text-white transition-colors">My Bookings</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>support@wanderlust.co</li>
                <li>+1 (555) 123-4567</li>
                <li>123 Travel Lane, Adventure City</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
            © 2024 Wanderlust.co. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
