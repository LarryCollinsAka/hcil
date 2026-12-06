import { Icon } from "@/components/site/Icon";
import { container } from "@/components/site/ui";
import type { HomeBlock } from "@/content/types";

type Props = Extract<HomeBlock, { type: "steps" }>["props"];

export function Steps({ id, eyebrow, title, subtitle, items }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 bg-gold-50 py-20 sm:py-24"
    >
      <div className={container}>
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-700">
            {eyebrow}
          </p>

          <h2
            id={`${id}-title`}
            className="mt-4 text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-green-950 sm:text-5xl"
          >
            {title}
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-green-800 sm:text-lg">
            {subtitle}
          </p>
        </div>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {items.map((item, index) => (
            <li
              key={`${index}-${item.title}`}
              className="group relative flex min-h-[270px] flex-col rounded-2xl border border-green-950/10 bg-white p-6 shadow-[0_12px_35px_-30px_rgba(0,22,17,0.5)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_20px_40px_-30px_rgba(0,22,17,0.55)] motion-reduce:transform-none motion-reduce:transition-none"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-full bg-gold-400 text-sm font-bold text-green-950">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {index < items.length - 1 ? (
                  <Icon
                    name="arrow"
                    className="hidden size-4 text-green-600 xl:block"
                  />
                ) : (
                  <span className="hidden size-2 rounded-full bg-gold-400 xl:block" />
                )}
              </div>

              <h3 className="mt-7 text-lg font-semibold leading-snug tracking-tight text-green-950">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-green-800">
                {item.text}
              </p>

              <div className="mt-auto pt-6">
                <div className="h-1 w-10 rounded-full bg-gold-400 transition-all duration-200 group-hover:w-16 motion-reduce:transition-none" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
