import { Link } from "wouter";
import { MapPin, Clock, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import type { Package } from "@shared/schema";

interface PackageCardProps {
  pkg: Package;
  index?: number;
}

export function PackageCard({ pkg, index = 0 }: PackageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="group h-full overflow-hidden border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-300 flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={pkg.image}
            alt={pkg.name}
            className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="absolute top-4 right-4">
            <Badge className="bg-white/90 text-foreground backdrop-blur-sm shadow-sm hover:bg-white font-semibold">
              <Star className="w-3 h-3 text-yellow-500 mr-1 fill-yellow-500" />
              {pkg.rating}
            </Badge>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
            <div className="flex items-center text-white/90 text-sm font-medium">
              <MapPin className="w-4 h-4 mr-1 text-primary-foreground" />
              {pkg.location}
            </div>
          </div>
        </div>

        <CardHeader className="pb-2">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-display font-bold text-xl leading-tight text-foreground group-hover:text-primary transition-colors">
              {pkg.name}
            </h3>
          </div>
        </CardHeader>

        <CardContent className="flex-grow">
          <div className="flex items-center text-muted-foreground text-sm mb-4">
            <Clock className="w-4 h-4 mr-1.5" />
            {pkg.duration}
          </div>
          <p className="text-muted-foreground line-clamp-2 text-sm">
            {pkg.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {pkg.features?.slice(0, 3).map((feature, i) => (
              <span
                key={i}
                className="inline-flex items-center px-2 py-1 rounded-md bg-secondary/30 text-secondary-foreground text-xs font-medium"
              >
                {feature}
              </span>
            ))}
          </div>
        </CardContent>

        <CardFooter className="pt-2 border-t bg-muted/20 flex items-center justify-between">
          <div>
            <span className="text-xs text-muted-foreground block">Starting from</span>
            <span className="text-lg font-bold text-primary">
              ${pkg.price}
            </span>
          </div>
          <Link href={`/packages/${pkg.id}`}>
            <Button size="sm" className="group/btn">
              Book Now
              <ArrowRight className="w-4 h-4 ml-1 transform group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
