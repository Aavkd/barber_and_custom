import { type ReactNode } from "react";

interface ServiceCardProps {
  name: string;
  description: string;
  price: string;
  icon: ReactNode;
}

export default function ServiceCard({
  name,
  description,
  price,
  icon,
}: ServiceCardProps) {
  return (
    <div className="bg-white border-l-4 border-or rounded-sm p-5 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-default">
      <div className="flex items-start justify-between gap-2">
        <div className="text-or mt-0.5">{icon}</div>
        <span className="font-title text-2xl text-or leading-none">{price}</span>
      </div>
      <div>
        <h3 className="font-title text-base font-semibold uppercase tracking-wide text-noir mb-1">
          {name}
        </h3>
        <p className="font-body text-sm text-anthracite leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
