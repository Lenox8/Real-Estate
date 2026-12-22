import { useState } from "react";
import { Star } from "lucide-react";

const RatingStars = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div role="group" aria-label="Avaliar testemunho" className="flex text-stone-700">
      {[...Array(5)].map((_, index) => {
        const current = index + 1;
        return (
          <button
            key={index}
            type="button" className="grid size-11 place-items-center rounded-full hover:bg-primary" aria-pressed={rating === current} aria-label={current + " de 5 estrelas"}
            onClick={() => setRating(current)}
            onMouseEnter={() => setHover(current)}
            onMouseLeave={() => setHover(0)}
          >
            <Star
              size={22}
              fill={current <= (hover || rating) ? "currentColor" : "none"}
              stroke="currentColor"
            />
          </button>
        );
      })}
    </div>
  );
};

export default RatingStars;
