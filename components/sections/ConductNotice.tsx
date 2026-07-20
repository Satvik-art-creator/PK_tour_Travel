import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const conductRules = [
  "No smoking inside the vehicle.",
  "No consumption of alcohol or any intoxicating substance inside the vehicle.",
  "Please keep the vehicle clean — no littering.",
  "Pets allowed only if confirmed in advance at time of booking.",
  "Reasonable luggage only — oversized or excess luggage must be mentioned at booking so the right vehicle is arranged.",
  "Seatbelts must be worn at all times during the journey.",
  "Respectful conduct toward the driver is expected; we reserve the right to end a ride/delivery in cases of misconduct.",
  "Any damage caused to the vehicle during transit is chargeable to the passenger/sender.",
  "Full-vehicle private booking only — the entire car is reserved for your party or your parcel; this is not a shared or pooled service.",
  "Booking lead time: All passenger trips and parcel deliveries must be booked at least 24 hours in advance.",
  "Fixed pricing policy: Standard 4-seater cars are charged at a fixed per-km rate, whether used for 1 passenger, up to 4 passengers, or for parcel delivery.",
  "Parcel delivery rules: No hazardous, illegal, flammable, or toxic items. Parcels must fit comfortably within the vehicle's boot or rear seat without blocking driver visibility. Sender and receiver contact details are mandatory.",
];

export function ConductNotice() {
  return (
    <section className="py-16 bg-bg-alt">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-bold text-center mb-2">
          Vehicle &amp; Passenger Guidelines
        </h2>
        <p className="text-center text-sm text-muted-foreground mb-8">
          To ensure a safe and comfortable experience for all passengers and
          drivers, the following rules apply to every booking.
        </p>

        <Card className="border-primary/20 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-primary">
              Passenger Conduct Policy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
              {conductRules.map((rule, i) => (
                <li key={i}>{rule}</li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
