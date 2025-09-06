import { Link as LinkIcon } from "lucide-react";

export type CardItem = {
  id: string | number;
  title: string;
  description: string;
  imageUrl: string;
  ctaLabel?: string;
  ctaHref?: string;
  variant?: "button" | "link"; // button => solid primary, link => text link with icon
};

interface CardWithImageProps {
  heading?: string;
  items: CardItem[];
  className?: string;
}

const cx = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(" ");

export default function CardWithImage({
  heading = "Card with Image",
  items,
  className,
}: CardWithImageProps) {
  return (
    <section
      className={cx(
        "rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900",
        className,
      )}
    >
      <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-4 sm:mb-6">
        {heading}
      </h2>

      <div className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
        {items.map((card) => (
          <article
            key={card.id}
            className="group rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Image */}
            <div className="p-4 sm:p-6 pb-0">
              <div className="overflow-hidden rounded-xl">
                <img
                  src={card.imageUrl}
                  alt={card.title}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 space-y-3">
              <h3 className="text-xl font-semibold tracking-tight text-slate-800 dark:text-slate-100">
                {card.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {card.description}
              </p>

              {/* CTA */}
              {card.ctaHref && card.ctaLabel && (
                card.variant === "link" ? (
                  <a
                    href={card.ctaHref}
                    className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition"
                  >
                    <LinkIcon className="h-4 w-4" />
                    <span className="font-medium">{card.ctaLabel}</span>
                  </a>
                ) : (
                  <a
                    href={card.ctaHref}
                    className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/30 active:translate-y-px transition"
                  >
                    {card.ctaLabel}
                  </a>
                )
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

