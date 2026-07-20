import { Card, CardContent } from "@/components/ui/card";
import { reviews } from "@/data/reviews";

export function ReviewsBlock() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">What Our Riders Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <Card key={i} className="bg-muted border-none shadow-sm">
              <CardContent className="pt-6">
                <div className="flex gap-1 text-primary mb-4 text-lg">
                  {"★".repeat(review.rating) + "☆".repeat(5 - review.rating)}
                </div>
                <p className="text-muted-foreground italic mb-4">&quot;{review.text}&quot;</p>
                <p className="font-semibold">— {review.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
