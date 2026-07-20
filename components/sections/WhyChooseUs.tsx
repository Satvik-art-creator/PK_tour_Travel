import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function WhyChooseUs() {
  const reasons = [
    { title: "On-Time Pickup", desc: "We value your time. Guaranteed prompt pickups for all pre-booked rides and deliveries." },
    { title: "Fixed Price Guarantee", desc: "Same fixed rate for 4-seater cars whether it is for parcel delivery, 1 passenger, or up to 4 passengers." },
    { title: "Parcel Delivery", desc: "Send packages safely. Direct door-to-door transport on all our outstation routes in private cars." },
    { title: "Verified Drivers", desc: "Experienced, background-checked professional drivers who navigate routes safely." },
    { title: "24h Planned Bookings", desc: "All bookings must be done 24 hours in advance to guarantee the highest service quality." },
    { title: "Pan-India Coverage", desc: "Seamless private transport and parcel shipping from Gurugram and Delhi to all parts of India." },
  ];

  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <Card key={i} className="bg-background shadow-sm hover:shadow transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg text-primary">{reason.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{reason.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
