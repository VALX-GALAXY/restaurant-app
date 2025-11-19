import destination01 from "@/assets/destination-01.jpg";
import destination02 from "@/assets/destination-02.jpg";
import destination03 from "@/assets/destination-03.jpg";
import destination04 from "@/assets/destination-04.jpg";
import destination05 from "@/assets/destination-05.jpg";

const destinations = [
  {
    id: 1,
    name: "Destination 01",
    image: destination01,
    label: "Top Rated Restaurant",
  },
  {
    id: 2,
    name: "Destination 02",
    image: destination02,
    label: "Top Rated Restaurant",
  },
  {
    id: 3,
    name: "Destination 03",
    image: destination03,
    label: "Top Rated Restaurant",
  },
  {
    id: 4,
    name: "Destination 04",
    image: destination04,
    label: "Top Rated Restaurant",
  },
  {
    id: 5,
    name: "Destination 05",
    image: destination05,
    label: "Top Rated Restaurant",
  },
];

const PrimeDestinations = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-warm-gray text-xs tracking-[0.3em] uppercase mb-3">
            Filter the Restaurants By
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground">
            Prime Destinations
          </h2>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.slice(0, 3).map((destination) => (
            <div 
              key={destination.id}
              className="group relative h-96 overflow-hidden rounded-sm shadow-soft hover:shadow-medium transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <img 
                src={destination.image}
                alt={destination.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              
              {/* Explore Label */}
              <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-sm border border-white/30 px-4 py-2">
                <p className="text-white text-[10px] tracking-[0.3em] uppercase font-light rotate-90 origin-center">
                  Explore
                </p>
              </div>
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <p className="text-xs tracking-[0.2em] uppercase mb-2 opacity-90">
                  {destination.label}
                </p>
                <h3 className="font-playfair text-3xl font-semibold">
                  {destination.name}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Two Destinations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {destinations.slice(3, 5).map((destination) => (
            <div 
              key={destination.id}
              className="group relative h-80 overflow-hidden rounded-sm shadow-soft hover:shadow-medium transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <img 
                src={destination.image}
                alt={destination.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              
              {/* Explore Label */}
              <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-sm border border-white/30 px-4 py-2">
                <p className="text-white text-[10px] tracking-[0.3em] uppercase font-light rotate-90 origin-center">
                  Explore
                </p>
              </div>
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <p className="text-xs tracking-[0.2em] uppercase mb-2 opacity-90">
                  {destination.label}
                </p>
                <h3 className="font-playfair text-3xl font-semibold">
                  {destination.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrimeDestinations;
