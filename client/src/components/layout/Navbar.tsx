import { Link, useLocation } from "wouter";
import { Plane, Map, BookOpen, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home", icon: Map },
    { href: "/packages", label: "Packages", icon: Plane },
    { href: "/bookings", label: "My Bookings", icon: BookOpen },
    { href: "/admin", label: "Admin", icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary text-primary-foreground p-2 rounded-lg group-hover:rotate-12 transition-transform duration-300">
            <Plane className="h-5 w-5" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">
            Wanderlust<span className="text-primary">.co</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant={location === item.href ? "secondary" : "ghost"}
                className={cn(
                  "gap-2 font-medium transition-all duration-200",
                  location === item.href && "text-primary bg-primary/10 hover:bg-primary/20"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          {/* Mobile menu could go here, for now keeping simple */}
          <Link href="/packages">
            <Button size="sm">Book Now</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
