import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function PackagesGrid() {
  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Tour Packages</h2>
        <p className="text-muted-foreground mb-10 max-w-2xl mx-auto">
          We offer curated outstation tour packages for families and groups. (Packages coming soon).
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow bg-background opacity-50">
            <CardHeader>
              <CardTitle>Golden Triangle Tour</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Delhi - Agra - Jaipur</p>
            </CardContent>
          </Card>
          {/* Add more package cards here when data is available */}
        </div>
      </div>
    </section>
  );
}
