import Link from "next/link";
import Image from "next/image";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cars } from "@/data/cars";

export function FleetGrid() {
  return (
    <section id="cars" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Our Fleet</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => (
            <Link key={car.slug} href={`/cars/${car.slug}-taxi`}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-48 bg-muted flex items-center justify-center border-b border-border text-muted-foreground relative">
                    <Image
                      src={`/images/cars/${car.image}`}
                      alt={`${car.name} taxi for Gurugram outstation trips`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle className="flex justify-between items-center text-xl">
                      <span>{car.name}</span>
                      <span className="text-primary font-bold text-lg">₹{car.ratePerKm}/km</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pb-3 space-y-2">
                    <p className="text-sm text-muted-foreground">
                      {car.seats} Seats · {car.ac ? "AC" : "Non-AC"}
                    </p>
                    <div className="bg-amber-500/10 text-amber-700 dark:text-amber-400 font-bold px-2.5 py-1 rounded-md border border-amber-500/30 text-[11px] leading-tight text-center tracking-tight">
                      + TOLL TAX + PARKING + MCD EXTRA
                    </div>
                  </CardContent>
                </div>
                <CardContent className="pt-0">
                  <p className="text-sm text-primary font-medium flex items-center justify-end">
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
