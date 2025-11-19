import { Filter, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

const RestaurantFilters = () => {
  const [filters, setFilters] = useState({
    within5km: false,
    rating4Plus: false,
    pureVeg: false,
    servesAlcohol: false,
  });

  const [sortBy, setSortBy] = useState("relevance");

  const toggleFilter = (key: keyof typeof filters) => {
    setFilters(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-white border-y border-border py-4">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-center gap-4">
          {/* Filter Button */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-warm-gray" />
            <span className="text-sm font-medium text-foreground">Filter</span>
          </div>

          {/* Sort By Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                Sort By: {sortBy === "relevance" ? "Relevance" : sortBy === "rating" ? "Rating" : "Distance"}
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-white">
              <DropdownMenuCheckboxItem 
                checked={sortBy === "relevance"}
                onCheckedChange={() => setSortBy("relevance")}
              >
                Relevance
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem 
                checked={sortBy === "rating"}
                onCheckedChange={() => setSortBy("rating")}
              >
                Rating
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem 
                checked={sortBy === "distance"}
                onCheckedChange={() => setSortBy("distance")}
              >
                Distance
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Filter Badges */}
          <div className="flex flex-wrap gap-2">
            <Badge 
              variant={filters.within5km ? "default" : "outline"}
              className="cursor-pointer hover:bg-bronze hover:text-white transition-colors"
              onClick={() => toggleFilter("within5km")}
            >
              Within 5km
            </Badge>
            <Badge 
              variant={filters.rating4Plus ? "default" : "outline"}
              className="cursor-pointer hover:bg-bronze hover:text-white transition-colors"
              onClick={() => toggleFilter("rating4Plus")}
            >
              Rating 4+
            </Badge>
            <Badge 
              variant={filters.pureVeg ? "default" : "outline"}
              className="cursor-pointer hover:bg-bronze hover:text-white transition-colors"
              onClick={() => toggleFilter("pureVeg")}
            >
              Pure Veg
            </Badge>
            <Badge 
              variant={filters.servesAlcohol ? "default" : "outline"}
              className="cursor-pointer hover:bg-bronze hover:text-white transition-colors"
              onClick={() => toggleFilter("servesAlcohol")}
            >
              Serves Alcohol
            </Badge>
          </div>

          {/* Book a Table Button */}
          <Button className="ml-auto bg-bronze hover:bg-bronze-dark text-white">
            Book a Table
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RestaurantFilters;
