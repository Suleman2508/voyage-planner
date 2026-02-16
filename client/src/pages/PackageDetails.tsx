import { useParams, useLocation } from "wouter";
import { MapPin, Clock, Star, Calendar, ArrowLeft, Check, Users } from "lucide-react";
import { usePackage } from "@/hooks/use-packages";
import { Navbar } from "@/components/layout/Navbar";
import { BookingForm } from "@/components/packages/BookingForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function PackageDetails() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { data: pkg, isLoading, error } = usePackage(Number(id));

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container px-4 mx-auto py-12">
          <Skeleton className="h-[400px] w-full rounded-3xl mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-40 w-full" />
            </div>
            <div>
              <Skeleton className="h-[500px] w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !pkg) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <h2 className="text-2xl font-bold mb-4">Package not found</h2>
          <Button onClick={() => setLocation("/packages")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Packages
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />

      {/* Hero Image */}
      <div className="relative h-[50vh] min-h-[400px] w-full overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <Badge className="mb-4 bg-primary text-primary-foreground hover:bg-primary/90 text-sm px-3 py-1">
                  <Star className="w-3.5 h-3.5 mr-1 fill-white" />
                  {pkg.rating} Rated
                </Badge>
                <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-4 drop-shadow-sm">
                  {pkg.name}
                </h1>
                <div className="flex items-center text-muted-foreground text-lg">
                  <MapPin className="w-5 h-5 mr-2" />
                  {pkg.location}
                </div>
              </div>
              <div className="text-left md:text-right bg-background/80 backdrop-blur-sm p-4 rounded-xl border">
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Price per person</p>
                <p className="text-3xl font-bold text-primary">${pkg.price}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-4 mx-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Overview */}
            <section>
              <h2 className="text-2xl font-display font-bold mb-4">Overview</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {pkg.description}
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                <div className="bg-secondary/20 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                  <Clock className="w-6 h-6 text-primary mb-2" />
                  <span className="text-sm font-bold text-foreground">{pkg.duration}</span>
                </div>
                <div className="bg-secondary/20 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                  <Calendar className="w-6 h-6 text-primary mb-2" />
                  <span className="text-sm font-bold text-foreground">Available All Year</span>
                </div>
                <div className="bg-secondary/20 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                  <Users className="w-6 h-6 text-primary mb-2" />
                  <span className="text-sm font-bold text-foreground">Group Friendly</span>
                </div>
                <div className="bg-secondary/20 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                  <Star className="w-6 h-6 text-primary mb-2" />
                  <span className="text-sm font-bold text-foreground">Top Rated</span>
                </div>
              </div>
            </section>

            <Separator />

            {/* Features */}
            <section>
              <h2 className="text-2xl font-display font-bold mb-6">What's Included</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pkg.features?.map((feature, i) => (
                  <div key={i} className="flex items-center p-3 rounded-lg bg-muted/30">
                    <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center mr-3">
                      <Check className="w-4 h-4" />
                    </div>
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Booking Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card className="shadow-lg border-primary/10 overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-primary to-teal-400" />
                <CardHeader>
                  <CardTitle className="font-display text-xl">Book This Trip</CardTitle>
                </CardHeader>
                <CardContent>
                  <BookingForm 
                    packageId={pkg.id} 
                    onSuccess={() => setLocation("/bookings")}
                  />
                  <p className="text-xs text-muted-foreground text-center mt-4">
                    Secure payment powered by Stripe. No credit card required for demo.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
