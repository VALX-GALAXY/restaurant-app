import { Star, MapPin, Tag, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface RestaurantCardProps {
  name: string;
  image: string;
  rating: number;
  cuisine: string;
  price: string;
  distance: string;
  address: string;
  offers: string[];
  hasTableBooking?: boolean;
  girfSpecial?: boolean;
}

const RestaurantCard = ({
  name,
  image,
  rating,
  cuisine,
  price,
  distance,
  address,
  offers,
  hasTableBooking = true,
  girfSpecial = false,
}: RestaurantCardProps) => {
  return (
    <div className="bg-white rounded-sm overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 group">
      <div className="flex flex-col md:flex-row">
        {/* Image */}
        <div className="md:w-64 h-48 md:h-auto relative overflow-hidden">
          <img 
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {girfSpecial && (
            <Badge className="absolute top-3 left-3 bg-accent text-white">
              GIRF SPECIAL
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-playfair text-2xl font-semibold text-foreground mb-1">
                {name}
              </h3>
              <p className="text-sm text-warm-gray">{cuisine}</p>
            </div>
            <div className="flex items-center gap-1 bg-accent text-white px-3 py-1 rounded-sm">
              <Star className="w-4 h-4 fill-white" />
              <span className="font-semibold">{rating}</span>
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-warm-gray mb-4">
            <span className="font-medium text-foreground">{price}</span>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{distance}</span>
            </div>
          </div>

          <p className="text-sm text-warm-gray mb-4">{address}</p>

          {/* Offers */}
          {offers.length > 0 && (
            <div className="space-y-2 mb-4">
              {offers.map((offer, index) => (
                <div key={index} className="flex items-start gap-2 text-sm">
                  <Tag className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-warm-gray">{offer}</span>
                </div>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-3">
            {hasTableBooking && (
              <Button className="bg-bronze hover:bg-bronze-dark text-white gap-2">
                <Calendar className="w-4 h-4" />
                Table Booking
              </Button>
            )}
            <Button variant="outline" className="hover:bg-muted">
              View Menu
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
