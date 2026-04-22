import { business } from "@/config/business";

const defaultBulletPoints = [
  "Experiență dovedită în domeniu",
  "Prețuri transparente și corecte",
  "Satisfacția clientului pe primul loc",
];

const defaultStats = [
  { value: "10+", label: "Ani experiență" },
  { value: "500+", label: "Clienți mulțumiți" },
  { value: "100%", label: "Garanție calitate" },
  { value: "24h", label: "Timp de răspuns" },
];

export default function About() {
  const bulletPoints = business.bulletPoints ?? defaultBulletPoints;
  const stats = business.stats ?? defaultStats;

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Despre noi
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {business.description}
            </p>
            <div className="flex flex-col gap-4">
              {bulletPoints.map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: business.primaryColor }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700">{point}</span>
                </div>
              ))}
            </div>
            <a
              href={`tel:${business.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 mt-8 font-semibold text-white px-6 py-3 rounded-full transition-opacity hover:opacity-90"
              style={{ backgroundColor: business.primaryColor }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 8V5z" />
              </svg>
              {business.phone}
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl p-6 text-center text-white"
                style={{ backgroundColor: business.primaryColor }}
              >
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-white/80 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
