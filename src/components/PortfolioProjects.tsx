import Button from "./Button";
import MobileCarousel from "./MobileCarousel";

const projects = [
  {
    name: "HC Construction",
    description: "Home remodeling and roofing",
    image: "/hc-construction.webp",
    url: "https://hcconstructioninc.com/",
  },
  {
    name: "Lairdwell Consulting",
    description: "AI consulting and business automation",
    image: "/lairdwell-consulting.webp",
    url: "https://lairdwellconsulting.com/",
  },
  {
    name: "Echelon Chiropractic",
    description: "Chiropractic care in Dickson, Tennessee",
    image: "/echelon-chiropractic.webp",
    url: "https://echelonchiro.com/",
  },
];

export default function PortfolioProjects() {
  return (
    <MobileCarousel className="grid grid-cols-1 gap-8 md:grid-cols-3">
      {projects.map(({ name, description, image, url }) => (
        <article key={name} className="glass flex h-full flex-col rounded-3xl p-5">
          <img
            src={image}
            alt={`${name} homepage`}
            width={960}
            height={525}
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] w-full rounded-xl bg-black/40 object-contain"
          />
          <h3 className="mt-5 text-xl font-bold text-white">{name}</h3>
          <p className="mb-5 mt-2 text-neutral-200">{description}</p>
          <div className="mt-auto">
            <Button asChild size="md" variant="primary">
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${name} (opens in a new tab)`}>
                Visit Website
              </a>
            </Button>
          </div>
        </article>
      ))}
    </MobileCarousel>
  );
}
