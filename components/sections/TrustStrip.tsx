export function TrustStrip() {
  return (
    <section className="bg-muted py-6 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm font-medium text-muted-foreground">
          <div className="flex items-center justify-center gap-2">
            <span className="text-primary text-lg">✓</span> 24×7 Availability
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="text-primary text-lg">✓</span> All-India Outstation Routes
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="text-primary text-lg">✓</span> Transparent, No-Hidden-Fee Pricing
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="text-primary text-lg">✓</span> Verified Professional Drivers
          </div>
        </div>
      </div>
    </section>
  );
}
