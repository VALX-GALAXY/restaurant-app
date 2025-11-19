import { Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const PromoVideo = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const handlePlayVideo = () => {
    setIsVideoPlaying(true);
  };

  return (
    <>
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-[hsl(30,8%,40%)] text-xs tracking-[0.3em] uppercase mb-3">
              Our Business
            </p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-8">
              Promotional Video
            </h2>

            <div className="relative aspect-video rounded-sm overflow-hidden shadow-medium group cursor-pointer"
                 onClick={handlePlayVideo}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Restaurant Promotional Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

              {/* Play Button Overlay */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <Button
                  size="lg"
                  className="w-20 h-20 rounded-full bg-white/90 hover:bg-white text-[hsl(30,35%,45%)] hover:scale-110 transition-all duration-300 shadow-lg"
                >
                  <Play className="w-10 h-10 fill-[hsl(30,35%,45%)] ml-1" />
                </Button>
              </div>

              {/* Decorative Text */}
              <div className="absolute bottom-8 left-8 text-white z-10">
                <p className="text-sm tracking-wider uppercase opacity-90">
                  Discover Our Story
                </p>
              </div>
            </div>

            <p className="mt-8 text-[hsl(30,8%,40%)] max-w-2xl mx-auto leading-relaxed">
              Watch how we're transforming the dining experience by connecting food lovers with the finest restaurants in town.
            </p>
          </div>
        </div>
      </section>

      <Dialog open={isVideoPlaying} onOpenChange={setIsVideoPlaying}>
        <DialogContent className="max-w-4xl p-0 bg-black border-0">
          <div className="relative aspect-video">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Restaurant Promotional Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default PromoVideo;
