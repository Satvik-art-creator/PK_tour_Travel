import { Card, CardContent } from "@/components/ui/card";
import { cars } from "@/data/cars";

export function PricingBlock() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-bold text-center mb-2">
          Simple, Transparent Pricing
        </h2>
        <p className="text-center text-muted-foreground mb-8">
          Per-km rates by car model — no hidden charges.
        </p>

        {/* Highlighted Extra Charges Notice Banner */}
        <div className="mb-6 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 rounded-xl p-3.5 text-center text-amber-900 dark:text-amber-200 font-bold text-sm shadow-sm flex items-center justify-center gap-2">
          <span>🏷️</span>
          <span>NOTE: TOLL TAX + PARKING + MCD CHARGES ARE EXTRA FOR ALL VEHICLES</span>
        </div>

        <Card className="shadow-sm border-primary/20 overflow-hidden">
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/5 border-b border-border">
                  <th className="text-left px-6 py-3 font-semibold">Car</th>
                  <th className="text-right px-6 py-3 font-semibold">Base Rate &amp; Extra Charges</th>
                </tr>
              </thead>
              <tbody>
                {cars.map((car, i) => (
                  <tr
                    key={car.slug}
                    className={i < cars.length - 1 ? "border-b border-border" : ""}
                  >
                    <td className="px-6 py-4 font-medium text-base">{car.name}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex flex-col sm:flex-row items-end sm:items-center justify-end gap-1.5 sm:gap-2">
                        <span className="text-primary font-bold text-base">₹{car.ratePerKm}/km</span>
                        <span className="text-[10px] sm:text-xs font-bold text-amber-700 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-300 px-2 py-0.5 rounded border border-amber-300 dark:border-amber-800">
                          + TOLL TAX + PARKING + MCD EXTRA
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <div className="mt-8 bg-primary/5 border border-primary/20 rounded-xl p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-left">
            <div className="bg-background p-4 rounded-lg border border-border shadow-sm flex flex-col justify-between">
              <div>
                <h4 className="font-semibold text-primary mb-1.5 flex items-center gap-1.5">
                  <span>⏱️</span> 24-Hour Booking Rule
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  All bookings for taxi services or parcel deliveries must be completed <strong>at least 24 hours in advance</strong> of the scheduled pickup.
                </p>
              </div>
            </div>

            <div className="bg-background p-4 rounded-lg border border-border shadow-sm flex flex-col justify-between">
              <div>
                <h4 className="font-semibold text-primary mb-1.5 flex items-center gap-1.5">
                  <span>💰</span> Fixed Price Policy
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  We charge a <strong>fixed per-vehicle rate</strong> for our 4-seater cars. The price is the same whether you use the car for parcel delivery, for 1 person, or for up to 4 passengers.
                </p>
              </div>
            </div>

            <div className="bg-background p-4 rounded-lg border border-border shadow-sm flex flex-col justify-between">
              <div>
                <h4 className="font-semibold text-primary mb-1.5 flex items-center gap-1.5">
                  <span>📦</span> Parcel Delivery Service
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Send items securely on outstation routes. Packages must fit safely inside a standard 4-seater vehicle (boot or rear cabin). Prohibited or dangerous materials are strictly banned.
                </p>
              </div>
            </div>

            <div className="bg-background p-4 rounded-lg border border-border shadow-sm flex flex-col justify-between">
              <div>
                <h4 className="font-semibold text-primary mb-1.5 flex items-center gap-1.5">
                  <span>🚗</span> Booking Requirements
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Minimum billing distance of <strong>250 km</strong> per booking. Non-refundable advance: ₹1,000 (Delhi pickup) / ₹500 (Gurugram pickup) is required to secure your ride.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center pt-4 border-t border-border/80">
            <p className="text-xs text-muted-foreground leading-relaxed font-medium">
              * <strong className="text-amber-700 dark:text-amber-400">TOLL TAX + PARKING + MCD CHARGES</strong> are extra and will be confirmed at booking time. Advance payment is non-refundable if cancelled by customer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
