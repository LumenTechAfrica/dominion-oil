import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
};

export function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="relative min-h-[430px] overflow-hidden bg-ink text-white">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover object-center opacity-[0.48]" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
      <div className="premium-grid absolute inset-0" />
      <div className="relative mx-auto flex min-h-[430px] max-w-7xl items-end px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-gilt">{eyebrow}</p>
          <h1 className="max-w-4xl text-4xl font-black leading-tight md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel md:text-xl">{description}</p>
        </div>
      </div>
    </section>
  );
}
