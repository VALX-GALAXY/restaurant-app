import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const News = () => {
  const newsItems = [
    {
      id: 1,
      date: "02",
      month: "DEC",
      title: "Historic restaurant renovated",
      category: "RESTAURANT",
      description: "Experience the newly renovated historic restaurant with modern amenities while preserving its classic charm.",
      image: "/placeholder.svg",
    },
    {
      id: 2,
      date: "04",
      month: "DEC",
      title: "Historic restaurant renovated",
      category: "RESTAURANT",
      description: "Discover the transformation of another iconic dining establishment with contemporary design elements.",
      image: "/placeholder.svg",
    },
    {
      id: 3,
      date: "06",
      month: "DEC",
      title: "Historic restaurant renovated",
      category: "RESTAURANT",
      description: "Join us in celebrating the grand reopening of this beautifully restored culinary landmark.",
      image: "/placeholder.svg",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-bronze-600 font-semibold mb-2 tracking-wider">OUR BLOG</p>
          <h2 className="font-playfair text-4xl md:text-5xl text-bronze-900 mb-4">
            Our News
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {newsItems.map((item) => (
            <article 
              key={item.id}
              className="bg-cream-50 rounded-lg overflow-hidden shadow-elegant hover:shadow-glow transition-all duration-300 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-bronze-600 text-background rounded-lg p-3 text-center">
                  <div className="text-xs font-semibold">{item.month}</div>
                  <div className="text-2xl font-bold">{item.date}</div>
                </div>
              </div>
              
              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-bronze-100 text-bronze-700 text-xs font-semibold rounded-full mb-3">
                  {item.category}
                </span>
                <h3 className="font-playfair text-xl text-bronze-900 mb-3 group-hover:text-bronze-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-warm-gray-600 mb-4 text-sm leading-relaxed">
                  {item.description}
                </p>
                <Button 
                  variant="outline" 
                  className="w-full border-bronze-300 text-bronze-700 hover:bg-bronze-600 hover:text-background"
                >
                  Read More
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
