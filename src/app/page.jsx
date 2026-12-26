export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFF5F7] text-[#2B3A4A] font-sans">

      <header className="flex items-center justify-between px-8 py-5 bg-white/90 backdrop-blur border-b border-[#FADADD] sticky top-0 z-10">
        <div className="text-2xl font-bold tracking-widest text-[#D86C8C]">
          SMILE
        </div>
        <nav className="flex gap-8 text-sm font-medium text-[#3A5A78]">
          <a href="#home" className="hover:text-[#D86C8C] transition">Home</a>
          <a href="#about" className="hover:text-[#D86C8C] transition">About Us</a>
          <a href="#contact" className="hover:text-[#D86C8C] transition">Contact</a>
        </nav>
      </header>

      <section
        id="home"
        className="flex flex-col items-center justify-center text-center px-6 py-28 bg-gradient-to-br from-[#FFE4EC] via-[#F5F9FF] to-[#D6ECFA]"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-[#5B8DB8] mb-3 font-semibold">
          Gentle Daily Care
        </p>
        <h1 className="text-4xl md:text-6xl font-bold text-[#2B3A4A] max-w-2xl leading-tight">
          Natural Skincare That Makes You Smile.
        </h1>
        <p className="mt-5 text-[#4E6478] max-w-lg text-base md:text-lg">
          Clean, hydrating formulas made with simple botanical ingredients to keep your skin calm and glowing every day.
        </p>
        <a
          href="#about"
          className="mt-8 px-8 py-3 bg-[#D86C8C] text-white rounded-full text-sm font-medium hover:bg-[#C25777] transition"
        >
          Discover More
        </a>
      </section>

      <section id="about" className="max-w-5xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Simple Visual Block (replace with an <img /> if you have one) */}
          <div className="h-80 bg-gradient-to-tr from-[#D6ECFA] to-[#FFE4EC] rounded-2xl flex items-center justify-center text-[#3A5A78] font-medium border border-[#FADADD]">
            [ Skincare Product Image ]
          </div>

          <div>
            <h2 className="text-3xl font-bold text-[#2B3A4A] mb-4">About Us</h2>
            <p className="text-[#4E6478] leading-relaxed mb-4">
              At <strong className="text-[#D86C8C]">Smile</strong>, we believe skincare shouldn&apos;t be complicated. We craft gentle, dermatologist-tested products free from harsh chemicals and synthetic fragrances.
            </p>
            <p className="text-[#4E6478] leading-relaxed">
              Every bottle is designed to nourish your skin barrier, whether you&apos;re starting your morning or winding down at night.
            </p>
          </div>
        </div>
      </section>

      <footer
        id="contact"
        className="bg-[#2B3A4A] text-[#FFF5F7] text-center px-6 py-10 mt-10"
      >
        <div className="text-xl font-bold tracking-widest text-[#F7B7C8] mb-2">
          SMILE
        </div>
        <p className="text-sm text-[#CBE4F9] mb-4">
          Simple. Clean. Honest Skincare.
        </p>
        <p className="text-xs text-[#9BB2C7]">
          &copy; {new Date().getFullYear()} Smile Skincare. All rights reserved.
        </p>
      </footer>

    </div>
  );
}