import { Star } from "lucide-react";

function StarRating({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Note : ${rating} sur ${max}`}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "text-or fill-or" : "text-blanc/20 fill-blanc/20"}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

interface AvisCardProps {
  author: string;
  date: string;
  rating: number;
  text: string;
}

export default function AvisCard({ author, date, rating, text }: AvisCardProps) {
  return (
    <article className="bg-anthracite border border-blanc/10 rounded-sm p-6 flex flex-col gap-4">
      <StarRating rating={rating} />
      <blockquote className="font-body text-sm text-blanc/85 leading-relaxed italic">
        «&nbsp;{text}&nbsp;»
      </blockquote>
      <footer className="mt-auto">
        <p className="font-title text-sm font-semibold uppercase tracking-wide text-blanc">
          {author}
        </p>
        <p className="font-body text-xs text-blanc/40 mt-0.5">{date}</p>
      </footer>
    </article>
  );
}
