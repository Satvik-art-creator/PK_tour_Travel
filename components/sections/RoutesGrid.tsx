import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { routes } from "@/data/routes";

export function RoutesGrid() {
  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Popular Routes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {routes.map((route) => (
            <Card key={route.slug} className="h-full">
              <CardHeader>
                <CardTitle className="text-lg">{route.origin} to {route.destination}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
