import Link from 'next/link';

// SEO & Facebook Open Graph Meta Tags
export const metadata = {
  title: 'Sabah Muaythai Events | SMC MMXXVI & 2026/2027 Calendar',
  description: 'Sabah Muaythai Championship MMXXVI (20-24 Jan 2027 at 1 Borneo Hypermall) registration is officially closed. View the full 2026/2027 event archive.',
  openGraph: {
    title: 'Sabah Muaythai Events | SMC MMXXVI',
    description: 'Registration is closed for Sabah Muaythai Championship MMXXVI (20-24 Jan 2027 at 1 Borneo Hypermall). View concluded 2026 events.',
    url: 'https://www.muaythaisbh.my/events',
    siteName: 'Sabah Muaythai',
    images: [
      {
        url: '/SMC.png',
        width: 1080,
        height: 1080,
        alt: 'Sabah Muaythai Championship MMXXVI',
      },
    ],
    locale: 'en_MY',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sabah Muaythai Events | SMC MMXXVI',
    description: 'Registration is closed for Sabah Muaythai Championship MMXXVI (20-24 Jan 2027).',
    images: ['/SMC.png'],
  },
};

export default function EventPage() {
  return (
    <div className="min-h-screen bg-[#050506] text-gray-200 font-sans p-4 sm:p-6 md:p-8 selection:bg-yellow-500 selection:text-black overflow-x-hidden">
      
      <div className="max-w-5xl mx-auto">

        {/* --- HEADER SECTION --- */}
        <div className="text-center mb-12 md:mb-16 pt-24 md:pt-32">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white uppercase italic tracking-tighter mb-4 leading-none">
            Events <span className="text-yellow-500">2026 / 2027</span>
          </h1>
          <p className="text-gray-400 text-xs md:text-sm font-bold uppercase tracking-[0.2em] md:tracking-[0.3em]">
            Official Sabah Muaythai Event Calendar & Archive
          </p>
        </div>

        {/* =========================================================================
            MAJOR HIGHLIGHT: SABAH MUAYTHAI CHAMPIONSHIP MMXXVI (REGISTRATION CLOSED)
           ========================================================================= */}
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[3rem] p-[2px] transition-all duration-300 bg-gradient-to-r from-zinc-700 via-zinc-600 to-zinc-700 shadow-[0_0_30px_rgba(0,0,0,0.6)] group mt-4 mb-12">
          <div className="bg-[#0a0a0c] h-full rounded-[30px] md:rounded-[46px] p-6 sm:p-8 md:p-12 flex flex-col lg:flex-row items-center gap-8 md:gap-12 relative z-10">
            
            {/* Poster */}
            <div className="w-full lg:w-5/12 flex-shrink-0 flex items-center justify-center">
              <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)] border border-zinc-700 transition-all duration-500 max-w-[300px] md:max-w-full">
                <img 
                  src="/SMC.png" 
                  alt="Sabah Muaythai Championship MMXXVI - Registration Closed" 
                  className="w-full h-auto object-cover grayscale opacity-60" 
                />
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <span className="bg-black/85 border-2 border-red-500 text-red-400 px-5 py-2.5 rounded-xl text-xs md:text-sm font-black uppercase tracking-widest shadow-2xl">
                    Registration Closed
                  </span>
                </div>
              </div>
            </div>

            {/* Details & Actions */}
            <div className="flex-grow text-center lg:text-left flex flex-col justify-center h-full w-full">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6">
                <span className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/40 text-yellow-500 text-[9px] md:text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full">
                  🏆 UPCOMING MAJOR CHAMPIONSHIP
                </span>

                <span className="inline-flex items-center gap-2 bg-red-600/20 border-2 border-red-500 text-red-400 text-[10px] md:text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-[0_0_20px_rgba(239,68,68,0.3)]">
                  🔒 REGISTRATION CLOSED
                </span>
              </div>
              
              <h3 className="text-3xl md:text-5xl lg:text-6xl font-black text-white uppercase italic tracking-tighter leading-tight mb-3">
                Sabah Muaythai Championship <br className="hidden md:block"/>
                <span className="text-yellow-500 text-2xl md:text-4xl lg:text-5xl">MMXXVI</span>
              </h3>

              <p className="text-zinc-400 text-xs md:text-sm font-semibold uppercase tracking-wider mb-6">
                Athlete registration officially closed on 15 December 2026. Thank you to all registered gyms and contingents!
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 md:gap-6 mb-8 w-full">
                <div className="flex items-center justify-center gap-3 text-zinc-300 text-[10px] md:text-xs font-black uppercase tracking-widest bg-zinc-900/80 border border-white/10 py-3 px-6 rounded-xl w-full sm:w-auto">
                  <span className="text-yellow-500 text-lg">📅</span> 20 - 24 January 2027
                </div>
                <div className="flex items-center justify-center gap-3 text-zinc-300 text-[10px] md:text-xs font-black uppercase tracking-widest bg-zinc-900/80 border border-white/10 py-3 px-6 rounded-xl w-full sm:w-auto">
                  <span className="text-yellow-500 text-lg">📍</span> 1 Borneo Hypermall, Kota Kinabalu
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start w-full">
                <button
                  disabled
                  className="bg-zinc-800 border border-red-500/40 text-red-400 px-8 py-4 rounded-2xl text-[10px] md:text-xs font-black uppercase tracking-widest cursor-not-allowed text-center"
                >
                  Registration Closed
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            EVENTS TIMELINE & ARCHIVE
           ========================================================================= */}
        <div className="space-y-6 md:space-y-8">

          {/* DEC - D1 Championship Tawau Showcase (Concluded) */}
          <EventCard 
            month="DEC" 
            year="2026"
            title="D1 Championship - Tawau Showcase"
            subtitle="5 December 2026 • Professional Fight Event"
            venue="Tawau, Sabah"
            status="CONCLUDED" 
            image="/d1championship.png"
          />

          {/* OCT - Sabah Muaythai Expo V2 (Concluded) */}
          <EventCard 
            month="OCT" 
            year="2026"
            title="Sabah Muaythai Expo V2 - The Rookie Challenge & Pro Debut"
            subtitle="9 - 11 October 2026 • Registration Closed"
            venue="Palm Square, Centre Point Sabah, KK"
            status="CONCLUDED"
            image="/smerookie.png"
          />

          {/* AUG - SUKMA Selangor (Concluded) */}
          <EventCard 
            month="AUG" 
            year="2026"
            title="Sukan Malaysia (SUKMA) Selangor"
            venue="Selangor"
            status="CONCLUDED" 
          />

          {/* JUL - Kejohanan Muaythai Kebangsaan (Concluded) */}
          <EventCard 
            month="JUL" 
            year="2026"
            title="Kejohanan Muaythai Kebangsaan 2026"
            venue="Kuala Lumpur"
            status="CONCLUDED" 
          />

          {/* JUN - IFMA World Championship (Concluded) */}
          <EventCard 
            month="JUN" 
            year="2026"
            title="IFMA World Interschool & World Championship 2026"
            subtitle="16 - 26 June 2026"
            venue="Kuala Lumpur"
            status="CONCLUDED" 
            images={['/ifma2.jpg', '/ifma1.jpg']}
          />

          {/* MAY - Ladies Fight (Concluded) */}
          <EventCard 
            month="MAY" 
            year="2026"
            title="Sabah Muaythai Expo - Ladies Fight"
            subtitle="Malaysia Book of Records Attempt"
            venue="Palm Square, Center Point Sabah"
            status="CONCLUDED" 
            image="/ladies.jpeg"
          />

          {/* APR - Young Guns U17 (Concluded) */}
          <EventCard 
            month="APR" 
            year="2026"
            title="Sabah Muaythai Expo - The Young Guns U17"
            subtitle="9 - 12 April 2026"
            venue="1 Borneo Hypermall"
            status="CONCLUDED" 
            image="/smeu17.png"
          />

        </div>

        {/* Back Button */}
        <div className="mt-16 md:mt-24 text-center pb-12 md:pb-20">
          <Link href="/" className="inline-flex items-center justify-center gap-3 text-gray-500 hover:text-white transition-colors text-[10px] md:text-xs font-black uppercase tracking-[0.3em] italic border border-white/5 hover:border-white/20 px-8 py-4 rounded-full bg-zinc-900/40">
            <span>←</span> Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}

// Reusable Event Card Component (Mobile Optimized with Image Support)
function EventCard({ month, year, title, subtitle, venue, status, highlight, image, images }) {
  const isPostponed = status === "POSTPONED";
  const isConcluded = status === "CONCLUDED";
  
  // Consolidate single image or array of images
  const displayImages = images || (image ? [image] : []);

  return (
    <div className={`
      relative overflow-hidden rounded-3xl md:rounded-[2.5rem] p-[1px] transition-all duration-300 hover:-translate-y-1 group
      ${highlight 
        ? 'bg-gradient-to-r from-yellow-500 to-amber-600 shadow-[0_0_20px_rgba(234,179,8,0.15)] hover:shadow-[0_0_30px_rgba(234,179,8,0.25)]' 
        : isConcluded
        ? 'bg-white/5 opacity-75 hover:opacity-100'
        : 'bg-white/5 hover:bg-white/10'}
    `}>
      <div className="bg-[#0a0a0c] h-full rounded-[23px] md:rounded-[39px] p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-8 relative z-10">
        
        {/* Date Badge - Stacks on mobile */}
        <div className={`
          flex flex-col items-center justify-center min-w-[100px] h-[100px] rounded-2xl border flex-shrink-0 w-full md:w-auto
          ${isPostponed ? 'bg-red-900/10 border-red-500/30' : isConcluded ? 'bg-zinc-900/50 border-white/5' : 'bg-zinc-900/80 border-white/10'}
          ${highlight ? 'border-yellow-500/30' : ''}
        `}>
          <span className={`text-2xl md:text-3xl font-black italic ${isPostponed ? 'text-red-500' : isConcluded ? 'text-zinc-500' : 'text-white'}`}>{month}</span>
          {year && (
            <span className={`text-[10px] font-black tracking-widest ${highlight ? 'text-yellow-500' : 'text-gray-500'}`}>{year}</span>
          )}
        </div>

        {/* Small Poster Images (if provided) */}
        {displayImages.length > 0 && (
          <div className="flex flex-row items-center justify-center gap-3 w-full md:w-auto flex-shrink-0">
            {displayImages.map((img, idx) => (
              <div 
                key={idx} 
                className={`
                  relative rounded-xl overflow-hidden border border-white/5 shadow-md w-20 md:w-24 bg-zinc-900
                  ${isConcluded ? 'grayscale opacity-60 group-hover:opacity-80 transition-opacity duration-300' : ''}
                `}
              >
                <img src={img} alt={`${title} poster`} className="w-full h-auto object-cover" />
              </div>
            ))}
          </div>
        )}

        {/* Content - Centers on mobile */}
        <div className="flex-grow text-center md:text-left flex flex-col justify-center">
          {isPostponed && (
            <span className="inline-block bg-red-600/20 border border-red-500/50 text-red-400 text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full mb-3 animate-pulse w-max mx-auto md:mx-0">
              ⚠️ POSTPONED TO A LATER DATE
            </span>
          )}
          
          <h3 className={`text-xl md:text-2xl lg:text-3xl font-black uppercase italic tracking-tight leading-tight mb-2 ${isConcluded ? 'text-zinc-300' : 'text-white'}`}>{title}</h3>
          {subtitle && <p className="text-gray-400 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-3">{subtitle}</p>}
          
          <div className="flex items-center justify-center md:justify-start gap-2 text-zinc-400 mt-2 text-[10px] md:text-xs font-black uppercase tracking-widest">
            <span className="text-sm">📍</span>
            <span>{venue}</span>
          </div>
        </div>

        {/* Status Badge - Full width block on mobile */}
        {!isPostponed && (
          <div className="min-w-[120px] text-center mt-4 md:mt-0 w-full md:w-auto">
            <span className={`
              text-[9px] md:text-[10px] font-black uppercase tracking-widest px-4 py-3 md:py-2 rounded-full border block w-full
              ${highlight 
                ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30' 
                : isConcluded
                ? 'bg-red-500/10 text-red-400 border-red-500/30'
                : 'bg-white/5 text-gray-400 border-white/10 group-hover:bg-white/10 group-hover:text-white transition-colors'}
            `}>
              {status}
            </span>
          </div>
        )}

      </div>
    </div>
  );
}
