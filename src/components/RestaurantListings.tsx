import RestaurantCard from "./RestaurantCard";
import restaurant01 from "@/assets/restaurant-01.jpg";
import restaurant02 from "@/assets/restaurant-02.jpg";
import restaurant03 from "@/assets/restaurant-03.jpg";

const restaurants = [
  {
    name: "Midnight Beer Cafe Restaurant",
    image: restaurant01,
    rating: 5.0,
    cuisine: "North Indian · Asian",
    price: "$1200 for two",
    distance: "0.4 km",
    address: "Portland Street, Fitzrovia, London",
    offers: ["Flat 40% off on pre-booking", "Up to 10% off with bank offers"],
    hasTableBooking: true,
    girfSpecial: true,
  },
  {
    name: "Courtyard By Maini's Green Leaf",
    image: restaurant02,
    rating: 3.8,
    cuisine: "Chinese · North Indian",
    price: "$1500 for two",
    distance: "2.7 km",
    address: "Portland Street, Fitzrovia, London",
    offers: ["Flat 15% off on pre-booking", "+3 more"],
    hasTableBooking: true,
    girfSpecial: true,
  },
  {
    name: "Garam Dharam",
    image: restaurant03,
    rating: 3.8,
    cuisine: "North Indian · South Indian",
    price: "$1000 for two",
    distance: "2.4 km",
    address: "Portland Street, Fitzrovia, London",
    offers: ["Up to 10% off with bank offers"],
    hasTableBooking: true,
    girfSpecial: true,
  },
  {
    name: "Theobroma",
    image: restaurant01,
    rating: 4.2,
    cuisine: "North Indian · Oriental",
    price: "$2000 for two",
    distance: "3.5 km",
    address: "Portland Street, Fitzrovia, London",
    offers: ["Flat 40% off on pre-booking", "+6 more"],
    hasTableBooking: true,
    girfSpecial: true,
  },
  {
    name: "Golden Paprika",
    image: restaurant02,
    rating: 4.8,
    cuisine: "Chinese · Asian",
    price: "$1400 for two",
    distance: "3.5 km",
    address: "Portland Street, Fitzrovia, London",
    offers: ["Flat 15% off on pre-booking", "+3 more"],
    hasTableBooking: true,
    girfSpecial: true,
  },
  {
    name: "Chowman",
    image: restaurant03,
    rating: 3.9,
    cuisine: "Chinese · Oriental",
    price: "$1200 for two",
    distance: "2.8 km",
    address: "Portland Street, Fitzrovia, London",
    offers: ["Up to 10% off with bank offers"],
    hasTableBooking: true,
    girfSpecial: true,
  },
  {
    name: "Hunger's Pizza",
    image: restaurant01,
    rating: 4.7,
    cuisine: "Pizza · Fast Food",
    price: "$500 for two",
    distance: "0.4 km",
    address: "Portland Street, Fitzrovia, London",
    offers: ["Flat 15% off on walk-in", "+1 more", "Up to 10% off with bank offers"],
    hasTableBooking: true,
    girfSpecial: true,
  },
  {
    name: "Curry Palace",
    image: restaurant02,
    rating: 4.6,
    cuisine: "Mughlai · North Indian",
    price: "$900 for two",
    distance: "1.1 km",
    address: "Portland Street, Fitzrovia, London",
    offers: ["Flat 10% off on walk-in", "+1 more"],
    hasTableBooking: true,
    girfSpecial: true,
  },
  {
    name: "Cobrew Cafe",
    image: restaurant03,
    rating: 4.3,
    cuisine: "Chinese · North Indian",
    price: "$700 for two",
    distance: "0.7 km",
    address: "Portland Street, Fitzrovia, London",
    offers: ["Flat 20% off on walk-in", "+1 more"],
    hasTableBooking: true,
    girfSpecial: true,
  },
];

const RestaurantListings = () => {
  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-6">
        <div className="space-y-6">
          {restaurants.map((restaurant, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <RestaurantCard {...restaurant} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RestaurantListings;
