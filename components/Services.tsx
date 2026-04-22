import { business } from "@/config/business";

const gridColsClass: Record<number, string> = {
  1: "grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

export default function Services() {
  const cols = gridColsClass[Math.min(business.services.length, 4)] ?? "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Serviciile noastre
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Oferim o gamă completă de servicii profesionale, adaptate nevoilor
            dumneavoastră.
          </p>
        </div>
        <div className={`grid grid-cols-1 ${cols} gap-6`}>
          {business.services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white text-xl font-bold shrink-0"
                style={{ backgroundColor: business.primaryColor }}
              >
                {index + 1}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm flex-1">{service.description}</p>
              {service.price && (
                <p
                  className="mt-4 text-sm font-semibold"
                  style={{ color: business.primaryColor }}
                >
                  {service.price}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
