export const PartnerLogos = () => {
  // Top 10 companies that would partner with investment platforms
  const partners = [
    { name: 'Goldman Sachs', logo: '📊' },
    { name: 'Morgan Stanley', logo: '💼' },
    { name: 'JP Morgan', logo: '🏦' },
    { name: 'BlackRock', logo: '🎯' },
    { name: 'Vanguard', logo: '📈' },
    { name: 'Fidelity', logo: '💰' },
    { name: 'Charles Schwab', logo: '⚡' },
    { name: 'Coinbase', logo: '₿' },
    { name: 'Stripe', logo: '💳' },
    { name: 'PayPal', logo: '🌐' },
  ];

  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Partners
          </h2>
          <p className="text-gray-600 text-lg">
            Trusted by leading global financial institutions
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100 cursor-pointer group"
            >
              <div className="text-center">
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
                  {partner.logo}
                </div>
                <p className="text-sm font-medium text-gray-700 group-hover:text-cyan-600 transition-colors">
                  {partner.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
