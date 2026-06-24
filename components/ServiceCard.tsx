import type { LucideIcon } from "lucide-react";

type ServiceCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export function ServiceCard({ title, description, icon: Icon }: ServiceCardProps) {
  return (
    <article className="group rounded border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-gilt hover:shadow-corporate">
      <div className="mb-5 grid h-12 w-12 place-items-center rounded bg-ink text-gilt transition group-hover:bg-ember group-hover:text-white">
        <Icon aria-hidden="true" size={23} />
      </div>
      <h3 className="text-xl font-bold text-ink">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
    </article>
  );
}
