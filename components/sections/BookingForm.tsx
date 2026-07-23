"use client";

import { useState } from "react";
import { cars } from "@/data/cars";
import { buildBookingMessage, whatsappLink } from "@/lib/whatsapp";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function BookingForm() {
  const [bookingType, setBookingType] = useState<"passenger" | "parcel">("passenger");
  const [origin, setOrigin] = useState<"Delhi" | "Gurugram">("Delhi");
  const [destination, setDestination] = useState("");
  const [carSlug, setCarSlug] = useState(cars[0].slug);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");

  function validate(): boolean {
    if (!destination.trim()) {
      setError("Please enter a destination.");
      return false;
    }
    if (!date || !time) {
      setError("Please select both a date and time.");
      return false;
    }

    const selectedDateTime = new Date(`${date}T${time}`);
    const minDateTime = new Date(Date.now() + 24 * 60 * 60 * 1000);

    if (selectedDateTime < minDateTime) {
      setError("Booking must be at least 24 hours from now.");
      return false;
    }

    setError("");
    return true;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const car = cars.find((c) => c.slug === carSlug)!;
    const message = buildBookingMessage({
      origin,
      destination: destination.trim(),
      date,
      time,
      carName: car.name,
      bookingType,
    });

    window.open(whatsappLink(0, message), "_blank", "noopener,noreferrer");
  }

  // Minimum date for the date picker (today)
  const today = new Date().toISOString().split("T")[0];

  return (
    <section className="py-16 bg-bg-alt" id="book">
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-3xl font-bold text-center mb-2" style={{ fontFamily: "var(--font-heading)" }}>
          Book Your Ride / Parcel Delivery
        </h2>
        <p className="text-center text-muted-foreground mb-6">
          Fill in details and send us a booking request on WhatsApp —
          we&apos;ll confirm your fare and availability directly.
        </p>

        {/* Highlighted Policy Notices */}
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mb-6 space-y-2 text-sm">
          <p className="font-semibold text-foreground flex items-center gap-1.5">
            <span>📢</span> Important Booking Policies:
          </p>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>24-Hour Lead Time:</strong> All bookings must be made at least 24 hours in advance.</li>
            <li><strong>Fixed Price Policy:</strong> Same fixed price applies whether you use a 4-seater car for parcel delivery, for 1 person, or for up to 4 persons.</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 bg-background rounded-xl border border-border p-6 shadow-sm">
          {/* Service Type */}
          <div>
            <label htmlFor="booking-type" className="block text-sm font-medium mb-1.5">
              Service Type
            </label>
            <select
              id="booking-type"
              value={bookingType}
              onChange={(e) => setBookingType(e.target.value as "passenger" | "parcel")}
              className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="passenger">Passenger Transport</option>
              <option value="parcel">Parcel Delivery</option>
            </select>
          </div>

          {/* Source */}
          <div>
            <label htmlFor="booking-source" className="block text-sm font-medium mb-1.5">
              Pickup City
            </label>
            <select
              id="booking-source"
              value={origin}
              onChange={(e) => setOrigin(e.target.value as "Delhi" | "Gurugram")}
              className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="Delhi">Delhi</option>
              <option value="Gurugram">Gurugram</option>
            </select>
          </div>

          {/* Destination */}
          <div>
            <label htmlFor="booking-destination" className="block text-sm font-medium mb-1.5">
              Destination Address
            </label>
            <input
              id="booking-destination"
              type="text"
              placeholder={bookingType === "parcel" ? "Enter delivery destination address" : "Enter your destination"}
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* Car */}
          <div>
            <label htmlFor="booking-car" className="block text-sm font-medium mb-1.5">
              Select Car Type
            </label>
            <select
              id="booking-car"
              value={carSlug}
              onChange={(e) => setCarSlug(e.target.value)}
              className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {cars.map((car) => (
                <option key={car.slug} value={car.slug}>
                  {car.name} ({car.seats} Seats) — ₹{car.ratePerKm}/km (+ TOLL TAX, PARKING & MCD EXTRA)
                </option>
              ))}
            </select>
            {bookingType === "parcel" && (
              <p className="text-xs text-muted-foreground mt-1.5">
                Note: Parcel delivery is conducted in your chosen private vehicle. 4-seater cars (Dzire, WagonR, Glanza, Swift) provide the same per-km rate.
              </p>
            )}
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="booking-date" className="block text-sm font-medium mb-1.5">
                Date (Min 24h advance)
              </label>
              <input
                id="booking-date"
                type="date"
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label htmlFor="booking-time" className="block text-sm font-medium mb-1.5">
                Time
              </label>
              <input
                id="booking-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          {/* Parcel Instructions Callout */}
          {bookingType === "parcel" && (
            <div className="text-xs text-amber-700 bg-amber-50 dark:bg-amber-950/20 dark:text-amber-300 p-3 rounded-lg border border-amber-200/50 space-y-1">
              <p className="font-semibold">📦 Parcel Delivery Requirements:</p>
              <ul className="list-disc list-inside space-y-0.5">
                <li>Package must fit safely inside the vehicle boot (trunk) or rear seat.</li>
                <li>No toxic, flammable, hazardous, or illegal goods allowed.</li>
                <li>Sender and receiver details will be confirmed by our team.</li>
              </ul>
            </div>
          )}

          {/* Error */}
          {error && (
            <p className="text-sm text-destructive font-medium">{error}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className={cn(
              buttonVariants({ size: "lg" }),
              "w-full h-10 bg-accent-brand hover:bg-accent-dark text-white text-sm"
            )}
          >
            {bookingType === "parcel" ? "Request Parcel Delivery on WhatsApp" : "Book Taxi on WhatsApp"}
          </button>
          
          <p className="text-xs text-center text-muted-foreground/70 mt-3 px-2 leading-relaxed">
            Please reach out only for genuine travel & delivery requirements. Fake bookings or repeated no-shows may result in blocking your number.
          </p>
        </form>

        {/* Reference rate note */}
        <div className="mt-8 bg-primary/10 border border-primary/20 rounded-lg p-5 text-center space-y-4 max-w-2xl mx-auto">
          <p className="text-sm font-semibold text-foreground">
            Rates shown are per-km reference pricing (Same fixed price for parcel or 1-4 people)
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 text-sm">
            <div className="bg-background px-4 py-2 rounded-md shadow-sm border border-primary/10 w-full sm:w-auto">
              Minimum ride: <strong className="text-primary">250 km</strong>
            </div>
            <div className="bg-background px-4 py-2 rounded-md shadow-sm border border-primary/10 w-full sm:w-auto">
              Advance payment: <strong className="text-primary">₹1,000</strong> (Delhi) / <strong className="text-primary">₹500</strong> (Gurugram)
            </div>
          </div>
          
          <div className="pt-2">
            <p className="text-xs font-bold text-amber-800 bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300 px-3.5 py-1.5 rounded-lg border border-amber-300 dark:border-amber-700 inline-block shadow-sm">
              🏷️ TOLL TAX + PARKING + MCD CHARGES ARE EXTRA ON ALL VEHICLES
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
