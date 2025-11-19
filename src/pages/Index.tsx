import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HotRestaurants from "@/components/HotRestaurants";
import PromoVideo from "@/components/PromoVideo";
import RestaurantFilters from "@/components/RestaurantFilters";
import RestaurantListings from "@/components/RestaurantListings";
import PrimeDestinations from "@/components/PrimeDestinations";
import CustomerReviews from "@/components/CustomerReviews";
import News from "@/components/News";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <HotRestaurants />
      <div id="promo-video">
        <PromoVideo />
      </div>
      <RestaurantFilters />
      <RestaurantListings />
      <PrimeDestinations />
      <CustomerReviews />
      <News />
      <Footer />
    </div>
  );
};

export default Index;
