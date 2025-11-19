import restaurant01 from "@/assets/restaurant-01.jpg";
import restaurant02 from "@/assets/restaurant-02.jpg";
import restaurant03 from "@/assets/restaurant-03.jpg";

const restaurants = [
  {
    id: 1,
    name: "Restaurant 01",
    image: restaurant01,
    bookings: "10",
    hotNumber: "01",
  },
  {
    id: 2,
    name: "Restaurant 02",
    image: restaurant02,
    bookings: "07",
    hotNumber: "02",
  },
  {
    id: 3,
    name: "Restaurant 03",
    image: restaurant03,
    bookings: "05",
    hotNumber: "03",
  },
];

const HotRestaurants = () => {
  return (
    <section id="hot-restaurants" className="py-20 bg-muted scroll-mt-20">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-warm-gray text-xs tracking-[0.3em] uppercase mb-3">
            High Rated Restaurants
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground">
            Top Hot Listed Restaurants
          </h2>
        </div>

        {/* Restaurant Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {restaurants.map((restaurant) => (
            <div 
              key={restaurant.id}
              className="group relative overflow-hidden bg-white rounded-sm shadow-soft hover:shadow-medium transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Hot Badge */}
                <div className="absolute top-4 left-4 bg-bronze text-white px-4 py-2 text-xs font-medium tracking-wider">
                  HOT
                </div>
                
                {/* Number Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-bronze-dark px-3 py-2 text-xl font-playfair font-bold">
                  {restaurant.hotNumber}
                </div>
              </div>

              {/* Info */}
              <div className="p-6 bg-white">
                <p className="text-xs text-warm-gray tracking-wider uppercase mb-2">
                  Booked {restaurant.bookings} Times Today
                </p>
                <h3 className="font-playfair text-2xl font-semibold text-foreground">
                  {restaurant.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HotRestaurants;
