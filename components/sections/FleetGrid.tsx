import Link from "next/link";
import Image from "next/image";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cars } from "@/data/cars";

export function FleetGrid() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Our Fleet</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => (
            <Link key={car.slug} href={`/cars/${car.slug}-taxi`}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full overflow-hidden">
                <div className="h-48 bg-muted flex items-center justify-center border-b border-border text-muted-foreground relative">
                  <Image
                    src={`/images/cars/${car.slug}.webp`}
                    alt={`${car.name} taxi for Gurugram outstation trips`}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{car.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-1">
                    {car.seats} Seats · {car.ac ? "AC" : "Non-AC"}
                  </p>
                  <p className="text-sm text-primary font-semibold mb-2">
                    ₹{car.ratePerKm}/km
                  </p>
                  <p className="text-sm text-primary font-medium">
                    View details →
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
