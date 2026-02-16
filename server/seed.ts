
import { storage } from "./storage";

export async function seedDatabase() {
  const existingPackages = await storage.getPackages();
  if (existingPackages.length > 0) {
    console.log("Database already seeded with packages.");
    return;
  }

  console.log("Seeding database with packages...");

  const packages = [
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
    }
  ];

  for (const pkg of packages) {
    await storage.createPackage(pkg);
  }

  console.log("Database seeded successfully.");
}
