import { Star } from "lucide-react";

const CustomerReviews = () => {
  const reviews = [
    {
      id: 1,
      name: "EMILY BROWN",
      role: "Guest review",
      rating: 5,
      comment: "Feugiat erat hendrerit necuis e ante otel inila duiman at finibus viverre-neca the sene on satien the mis drana inc fermen norttito.sit space, mus nellentesque habitan.",
    },
    {
      id: 2,
      name: "JOHN SMITH",
      role: "Guest review",
      rating: 5,
      comment: "Exceptional dining experience! The ambiance was perfect and the service was outstanding. Every dish was prepared to perfection.",
    },
    {
      id: 3,
      name: "SARAH WILSON",
      role: "Guest review",
      rating: 5,
      comment: "Amazing food quality and presentation. The staff was incredibly attentive and made our evening truly memorable. Highly recommended!",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-cream-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-bronze-600 font-semibold mb-2 tracking-wider">TESTIMONIALS</p>
          <h2 className="font-playfair text-4xl md:text-5xl text-bronze-900 mb-4">
            What Client's Say?
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review) => (
            <div 
              key={review.id}
              className="bg-background rounded-lg p-8 shadow-elegant hover:shadow-glow transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-bronze-500 text-bronze-500" />
                ))}
              </div>
              <p className="text-warm-gray-600 mb-6 italic leading-relaxed">
                "{review.comment}"
              </p>
              <div className="border-t border-bronze-200 pt-4">
                <h4 className="font-semibold text-bronze-900 tracking-wide">{review.name}</h4>
                <p className="text-bronze-600 text-sm">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
