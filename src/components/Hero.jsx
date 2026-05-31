export default function Hero() {
  return (
    <section className="mt-[126px]">
      {/* 3-Panel Hero — exact Revolve layout */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr] w-full" style={{ minHeight: 'calc(100vh - 126px)', maxHeight: '700px' }}>
        {/* Left Image */}
        <div className="relative overflow-hidden">
          <img
            src="/images/blue-street-tee.jpg"
            alt="Miraesta Editorial"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute bottom-3 left-3">
            <span className="text-[10px] tracking-[0.1em] uppercase text-white/80">
              Miraesta
            </span>
          </div>
        </div>

        {/* Center Text Block — exact Revolve typography */}
        <div className="flex flex-col items-center justify-center bg-white px-6 py-12 md:py-0 text-center">
          <p className="text-[13px] tracking-[0.04em] text-black mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            JUST DROPPED
          </p>
          <h1
            className="leading-[0.95] mb-5 text-black"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(48px, 5.5vw, 80px)',
              fontWeight: 400,
              letterSpacing: '-0.01em',
            }}
          >
            NEW
            <br />
            STREET
            <br />
            LOOKS
          </h1>
          <p className="text-[13px] text-[#666] mb-5 max-w-[260px] leading-[1.5]" style={{ fontFamily: "'Inter', sans-serif" }}>
            We hand-selected the hottest
            <br />
            styles to wear this season.
          </p>
          <button
            onClick={() => {
              document.getElementById('best-sellers')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-[13px] font-bold tracking-[0.02em] text-black uppercase hover:underline"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            SHOP NOW
          </button>
        </div>

        {/* Right Image */}
        <div className="relative overflow-hidden hidden md:block">
          <img
            src="/images/honeycomb-tee.png"
            alt="Miraesta Street Style"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>

      {/* Sub-Hero Banner Strip — exact Revolve style */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#e5e5e5]">
        <button
          onClick={() => {
            document.getElementById('best-sellers')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex items-center justify-center py-4 border-b md:border-b-0 md:border-r border-[#e5e5e5] hover:bg-[#fafafa] transition-colors duration-200 text-left w-full"
        >
          <div className="text-center">
            <p className="text-[13px] font-bold tracking-[0.02em] uppercase text-black">Just In</p>
            <p className="text-[11px] text-[#666]">Shop Now</p>
          </div>
        </button>
        <button
          onClick={() => {
            document.getElementById('trending-now')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex items-center justify-center py-4 hover:bg-[#fafafa] transition-colors duration-200 text-left w-full"
        >
          <div className="text-center">
            <p className="text-[13px] font-bold tracking-[0.02em] uppercase text-black">Now at Miraesta: Streetwear</p>
            <p className="text-[11px] text-[#666]">Shop Now</p>
          </div>
        </button>
      </div>
    </section>
  );
}
