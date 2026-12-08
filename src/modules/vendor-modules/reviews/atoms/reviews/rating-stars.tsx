import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
}

export const RatingStars = ({ rating }: RatingStarsProps) => {
  return (
    <span className="flex items-center gap-1.5">
      <span className="flex shrink-0 items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={`size-3.5 ${
              index < rating ? "fill-accent text-accent" : "text-text-muted/50"
            }`}
          />
        ))}
      </span>
      <span className="text-xs font-semibold text-text-secondary">
        {rating}/5
      </span>
    </span>
  );
};
