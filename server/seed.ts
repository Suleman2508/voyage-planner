
import { storage } from "./storage";

export async function seedDatabase() {
  const existingPackages = await storage.getPackages();
  
  const packagesData = [
    {
      name: "Bali Paradise Escape",
      location: "Bali, Indonesia",
      price: 1200,
      description: "Experience the ultimate tropical getaway with our 5-day Bali Paradise Escape. Includes flights, luxury accommodation, and guided tours.",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
      features: ["Flights Included", "5-Star Hotel", "Daily Breakfast", "Island Tour"],
      rating: "4.8",
      duration: "5 Days, 4 Nights"
    },
    {
      name: "Swiss Alps Adventure",
      location: "Interlaken, Switzerland",
      price: 2500,
      description: "Breath-taking views and thrilling activities await in the Swiss Alps. Perfect for adventure seekers and nature lovers.",
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7",
      features: ["Train Pass", "Mountain Guide", "Ski Equipment", "Fondue Dinner"],
      rating: "4.9",
      duration: "7 Days, 6 Nights"
    },
    {
      name: "Kyoto Cultural Journey",
      location: "Kyoto, Japan",
      price: 1800,
      description: "Immerse yourself in the rich history and culture of Kyoto. Visit ancient temples, participate in tea ceremonies, and explore bamboo forests.",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e",
      features: ["Temple Pass", "Tea Ceremony", "Kimono Rental", "Local Guide"],
      rating: "4.7",
      duration: "6 Days, 5 Nights"
    },
    {
      name: "Santorini Sunset Dreams",
      location: "Santorini, Greece",
      price: 2200,
      description: "Relax in the stunning white-washed buildings of Santorini. Enjoy breathtaking sunsets, delicious Mediterranean cuisine, and crystal-clear waters.",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff",
      features: ["Caldera View Room", "Sunset Cruise", "Wine Tasting", "Airport Transfer"],
      rating: "4.9",
      duration: "5 Days, 4 Nights"
    },
    {
      name: "New York City Lights",
      location: "New York, USA",
      price: 1500,
      description: "Feel the energy of the city that never sleeps. Explore Times Square, Central Park, and world-class museums.",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9",
      features: ["City Pass", "Broadway Show Ticket", "Statue of Liberty Tour", "Rooftop Bar Access"],
      rating: "4.6",
      duration: "4 Days, 3 Nights"
    },
    {
      name: "Parisian Romance",
      location: "Paris, France",
      price: 1900,
      description: "Experience the magic of the City of Light. Enjoy a dinner cruise on the Seine and a visit to the Eiffel Tower.",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
      features: ["Seine Dinner Cruise", "Eiffel Tower Access", "Louvre Museum Pass", "Charming Hotel"],
      rating: "4.8",
      duration: "5 Days, 4 Nights"
    },
    {
      name: "Safari Adventure",
      location: "Maasai Mara, Kenya",
      price: 2800,
      description: "Witness the Great Migration and the Big Five in their natural habitat with our premium safari package.",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801",
      features: ["Game Drives", "Luxury Tent Stay", "All Meals Included", "Expert Guide"],
      rating: "4.9",
      duration: "6 Days, 5 Nights"
    },
    {
      name: "Great Barrier Reef Exploration",
      location: "Queensland, Australia",
      price: 2100,
      description: "Dive into the world's largest coral reef system. Perfect for snorkeling, diving, and island hopping.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      features: ["Snorkeling Gear", "Catamaran Trip", "Island Resort Stay", "Guided Dive"],
      rating: "4.7",
      duration: "5 Days, 4 Nights"
    },
    {
      name: "Tuscan Vineyard Escape",
      location: "Tuscany, Italy",
      price: 1750,
      description: "Indulge in the finest wines and rolling hills of Tuscany. A peaceful retreat for food and wine enthusiasts.",
      image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963",
      features: ["Wine Tasting", "Farm-to-Table Meals", "Boutique Villa", "Cooking Class"],
      rating: "4.8",
      duration: "4 Days, 3 Nights"
    },
    {
      name: "Icelandic Northern Lights",
      location: "Reykjavik, Iceland",
      price: 2400,
      description: "Chase the Aurora Borealis and relax in geothermal spas. A winter wonderland adventure like no other.",
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7",
      features: ["Aurora Hunt", "Blue Lagoon Entry", "Golden Circle Tour", "Glacier Hike"],
      rating: "4.9",
      duration: "5 Days, 4 Nights"
    }
  ];

  for (const pkg of packagesData) {
    const exists = existingPackages.find(p => p.name === pkg.name);
    if (!exists) {
      console.log(`Adding package: ${pkg.name}`);
      await storage.createPackage(pkg);
    }
  }

  console.log("Database seed check complete.");
}
