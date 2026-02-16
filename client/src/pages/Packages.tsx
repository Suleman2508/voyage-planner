import { motion } from "framer-motion";
import { usePackages } from "@/hooks/use-packages";
import { PackageCard } from "@/components/packages/PackageCard";
import { Navbar } from "@/components/layout/Navbar";
import { Skeleton } from "@/components/ui/skeleton";

export default function Packages() {
  const { data: packages, isLoading } = usePackages();

  return (
    <div className="min-h-screen bg-muted/10">
      <Navbar />
      
      <div className="bg-primary/5 py-12 md:py-20">
        <div className="container px-4 mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Explore Packages
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our curated selection of travel experiences designed to inspire and delight.
          </p>
        </div>
      </div>

      <div className="container px-4 mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            Array(6).fill(0).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-[300px] w-full rounded-2xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-10 w-1/3" />
              </div>
            ))
          ) : packages && packages.length > 0 ? (
            packages.map((pkg, i) => (
              <PackageCard key={pkg.id} pkg={pkg} index={i} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <h3 className="text-xl font-medium text-muted-foreground">No packages found</h3>
              <p className="mt-2 text-muted-foreground/80">Check back later for new destinations!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
