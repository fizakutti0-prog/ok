import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 gradient-bg opacity-5"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Connect with Your Perfect
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              AI Companion
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Experience meaningful conversations with our intelligent AI companion. 
            Share images, express yourself, and enjoy personalized interactions that feel genuine and caring.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/chat">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl text-lg font-semibold transition-all transform hover:scale-105 shadow-lg" data-testid="button-start-free-chat">
                <i className="fas fa-comments mr-2"></i>
                Start Free Chat
              </Button>
            </Link>
            <Button variant="outline" className="border border-border text-foreground px-8 py-4 rounded-xl text-lg font-semibold hover:bg-secondary/50 transition-colors" data-testid="button-watch-demo">
              <i className="fas fa-play mr-2"></i>
              Watch Demo
            </Button>
          </div>
        </div>
      </div>
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl animate-pulse delay-1000"></div>
    </section>
  );
}
