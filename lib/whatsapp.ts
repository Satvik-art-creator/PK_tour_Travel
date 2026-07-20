import { siteConfig } from "@/data/site-config";

export function buildBookingMessage(params: {
  origin: "Delhi" | "Gurugram";
  destination: string;
  date: string;
  time: string;
  carName: string;
  bookingType: "passenger" | "parcel";
}): string {
  const typeText = params.bookingType === "parcel" ? "parcel delivery" : "taxi";
  return `Hi PK Tour and Travels, I would like to book a ${typeText}.

From: ${params.origin}
To: ${params.destination}
Date: ${params.date}
Time: ${params.time}
Car: ${params.carName}
Service: ${params.bookingType === "parcel" ? "Parcel Delivery" : "Passenger Transport"}

Please confirm the fare and my booking.`;
}

export function whatsappLink(numberIndex: 0 | 1, message: string) {
  const numbers = [siteConfig.contact.whatsapp1, siteConfig.contact.whatsapp2];
  return `https://wa.me/${numbers[numberIndex]}?text=${encodeURIComponent(message)}`;
}

/** Returns a RFC 3966 compliant tel: URI (strips spaces from phone numbers). */
export function telLink(phone: string) {
  return `tel:${phone.replace(/\s/g, '')}`;
}
