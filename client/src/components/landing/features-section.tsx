export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need for intelligent conversations and creative collaboration
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-card rounded-xl p-6 shadow-sm border border-border hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <i className="fas fa-brain text-primary text-xl"></i>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">AI-Powered Responses</h3>
            <p className="text-muted-foreground">
              Advanced language model provides intelligent, contextual responses for any conversation topic.
            </p>
          </div>
          {/* Feature 2 */}
          <div className="bg-card rounded-xl p-6 shadow-sm border border-border hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
              <i className="fas fa-images text-accent text-xl"></i>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Image Sharing</h3>
            <p className="text-muted-foreground">
              Share and discuss images seamlessly within your chat conversations.
            </p>
          </div>
          {/* Feature 3 */}
          <div className="bg-card rounded-xl p-6 shadow-sm border border-border hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mb-4">
              <i className="fas fa-mobile-alt text-destructive text-xl"></i>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Mobile Responsive</h3>
            <p className="text-muted-foreground">
              Perfect chat experience across all devices - desktop, tablet, and mobile.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
