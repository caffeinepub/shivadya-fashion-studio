import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/shivadya-hero.dim_1600x600.png"
            alt="Shivadya Fashion Studio"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-foreground mb-6 tracking-tight">
            Shivadya Fashion Studio
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
            Discover timeless elegance and contemporary style in our curated collection
          </p>
          <Link to="/catalogue">
            <Button size="lg" className="gap-2 text-base px-8">
              Explore Collection
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-6">
              Crafted with Passion
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              At Shivadya Fashion Studio, we believe in creating pieces that tell a story. Each item in our
              collection is carefully selected to bring you the perfect blend of tradition and modernity. Browse our
              catalogue and reach out to us for any inquiries.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
