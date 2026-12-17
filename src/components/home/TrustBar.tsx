import Image from 'next/image'

const CLIENTS = [
  { name: 'Delta Air Lines',  logo: '/logos/delta.svg' },
  { name: 'Emirates',         logo: '/logos/emirates.svg' },
  { name: 'Aer Lingus',       logo: '/logos/aer-lingus.svg' },
  { name: 'Air New Zealand',  logo: '/logos/air-new-zealand.svg' },
  { name: 'Citibank',         logo: '/logos/citibank.svg' },
  { name: 'American Express', logo: '/logos/amex.svg' },
  { name: 'Sabre',            logo: '/logos/sabre.svg' },
  { name: 'Turkish Airlines', logo: '/logos/turkish-airlines.svg' },
]

// Duplicate for seamless loop
const DOUBLED = [...CLIENTS, ...CLIENTS]

export default function TrustBar(): JSX.Element {
  return (
    <div className="bg-white border-b border-border py-10 overflow-hidden">
      <div className="container-site mb-6">
        <p className="text-[12px] font-bold tracking-[2.5px] text-muted/70 uppercase text-center">
          Trusted by the world&apos;s most demanding airlines &amp; financial institutions
        </p>
      </div>

      {/* Marquee strip */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, white 0%, transparent 100%)' }} />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(270deg, white 0%, transparent 100%)' }} />

        <div className="marquee-track">
          {DOUBLED.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className="flex flex-col items-center gap-2 mx-10 group flex-shrink-0 w-28"
            >
              <div className="h-10 w-full flex items-center justify-center">
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={112}
                  height={40}
                  className="max-h-10 w-auto object-contain opacity-40 group-hover:opacity-80 transition-opacity duration-300 grayscale group-hover:grayscale-0"
                />
              </div>
              <span className="text-[11.5px] font-semibold text-muted/60 text-center leading-tight tracking-wide whitespace-nowrap">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
