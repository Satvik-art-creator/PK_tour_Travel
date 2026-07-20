export function TrustStats() {
  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-5xl font-bold mb-2">500+</div>
            <div className="text-lg opacity-90">Rides Completed</div>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2">100+</div>
            <div className="text-lg opacity-90">Cities Covered</div>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2">5+</div>
            <div className="text-lg opacity-90">Years of Trusted Service</div>
          </div>
        </div>
      </div>
    </section>
  );
}
