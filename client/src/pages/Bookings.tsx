import { useBookings } from "@/hooks/use-bookings";
import { Navbar } from "@/components/layout/Navbar";
import { format } from "date-fns";
import { Loader2, Calendar, MapPin, User, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { usePackages } from "@/hooks/use-packages";

export default function Bookings() {
  const { data: bookings, isLoading: bookingsLoading } = useBookings();
  const { data: packages } = usePackages();

  const getPackageName = (packageId: number) => {
    return packages?.find(p => p.id === packageId)?.name || "Unknown Package";
  };

  const getPackageLocation = (packageId: number) => {
    return packages?.find(p => p.id === packageId)?.location || "";
  };

  return (
    <div className="min-h-screen bg-muted/10">
      <Navbar />

      <div className="container px-4 mx-auto py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold">My Bookings</h1>
            <p className="text-muted-foreground mt-1">Manage your upcoming and past trips</p>
          </div>
        </div>

        {bookingsLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : bookings && bookings.length > 0 ? (
          <div className="grid gap-6">
            {bookings.map((booking) => (
              <Card key={booking.id} className="overflow-hidden border-l-4 border-l-primary hover:shadow-md transition-shadow">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    <div className="p-6 flex-grow space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <Badge variant="outline" className="mb-2 border-primary/30 text-primary bg-primary/5">
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </Badge>
                          <h3 className="text-xl font-bold font-display">{getPackageName(booking.packageId)}</h3>
                          <div className="flex items-center text-muted-foreground mt-1 text-sm">
                            <MapPin className="w-3.5 h-3.5 mr-1" />
                            {getPackageLocation(booking.packageId)}
                          </div>
                        </div>
                        <div className="text-right hidden md:block">
                          <span className="text-sm text-muted-foreground block">Booking ID</span>
                          <span className="font-mono text-sm">#{booking.id.toString().padStart(6, '0')}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border/50">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center mr-3 text-foreground/80">
                            <Calendar className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Travel Date</p>
                            <p className="font-medium text-sm">
                              {format(new Date(booking.travelDate), "MMMM d, yyyy")}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center mr-3 text-foreground/80">
                            <User className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Traveler</p>
                            <p className="font-medium text-sm">{booking.customerName}</p>
                          </div>
                        </div>

                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center mr-3 text-foreground/80">
                            <CheckCircle className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Guests</p>
                            <p className="font-medium text-sm">{booking.guests} Person(s)</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-2xl border shadow-sm">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-medium mb-2">No bookings yet</h3>
            <p className="text-muted-foreground max-w-sm mx-auto mb-6">
              You haven't booked any trips yet. Explore our packages to find your next adventure.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
