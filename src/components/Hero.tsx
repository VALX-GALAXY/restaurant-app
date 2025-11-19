import { Search, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Stars */}
        <div className="flex items-center justify-center gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-accent text-accent" />
          ))}
        </div>

        {/* Subtitle */}
        <p className="text-cream text-xs md:text-sm tracking-[0.3em] uppercase mb-4 font-light">
          Unique Place to Enjoy Best Food
        </p>

        {/* Main Heading */}
        <h1 className="font-playfair text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          DISCOVER THE BEST
          <br />
          FOOD NEAR YOU
        </h1>

        {/* Tagline */}
        <div className="inline-block border border-white/30 px-6 py-2 mb-12">
          <p className="text-white text-xs md:text-sm tracking-[0.2em] uppercase font-light">
            The Best Restaurants at the Best Price
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 bg-white p-2 rounded-sm shadow-medium">
            <div className="flex-1 flex items-center gap-2 px-4 md:border-r border-border">
              <Search className="w-5 h-5 text-warm-gray flex-shrink-0" />
              <Input 
                placeholder="What are you looking for..."
                className="border-0 focus-visible:ring-0 text-sm"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    const hotSection = document.getElementById('hot-restaurants');
                    hotSection?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              />
            </div>
            <div className="flex-1 flex items-center gap-2 px-4">
              <MapPin className="w-5 h-5 text-warm-gray flex-shrink-0" />
              <Input 
                placeholder="Address, neighborhood..."
                className="border-0 focus-visible:ring-0 text-sm"
              />
            </div>
            <Button 
              className="bg-bronze hover:bg-bronze-dark text-white px-8 py-6 text-sm font-medium tracking-wider uppercase transition-all hover:shadow-lg"
              onClick={() => {
                const hotSection = document.getElementById('hot-restaurants');
                hotSection?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Search
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
