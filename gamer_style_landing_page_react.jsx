export default function GamerLandingPage() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-900/40 via-black to-fuchsia-900/30" />

      <header className="relative z-10 flex items-center justify-between px-10 py-6 border-b border-violet-500/20 backdrop-blur-sm">
        <h1 className="text-3xl font-black tracking-widest text-violet-400">
          OptiFignight
        </h1>

        <nav className="flex gap-6 text-sm font-semibold text-zinc-300">
          <a href="#" className="hover:text-violet-400 transition">Inicio</a>
          <a href="#" className="hover:text-violet-400 transition">Tienda</a>
          <a href="https://discord.gg/FVZsPND5r" target="_blank" className="hover:text-violet-400 transition">Discord</a>
          <a href="#" className="hover:text-violet-400 transition">Contacto</a>
        </nav>
      </header>

      <main className="relative z-10 px-10 py-24 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-violet-500/20 border border-violet-500/30 text-violet-300 text-sm mb-6">
              NEXT GEN GAMING EXPERIENCE
            </span>

            <h2 className="text-6xl font-black leading-tight mb-6">
              Domina el
              <span className="text-violet-400"> juego</span>
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed mb-8 max-w-xl">
              Plataforma gamer moderna con diseño RGB, efectos neon y estilo competitivo. Ideal para servidores, esports o comunidades gaming.
            </p>

            <div className="flex gap-4 flex-wrap">
              <a
                href="https://discord.gg/FVZsPND5r"
                target="_blank"
                className="px-8 py-4 rounded-2xl bg-violet-500 hover:bg-violet-400 transition font-bold shadow-2xl shadow-violet-500/40"
              >
                DISCORD OPTIFIGNIGHT
              </a>

              <a
                href="https://discord.gg/mC5aPg9j"
                target="_blank"
                className="px-8 py-4 rounded-2xl border border-violet-500/40 hover:bg-violet-500/10 transition font-bold"
              >
                DISCORD NK RUST
              </a>

              <a
                href="https://discord.gg/FVZsPND5r"
                target="_blank"
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:scale-105 transition font-black shadow-2xl shadow-fuchsia-500/40"
              >
                ADQUIRIR OPTIMIZACIÓN - $5000 ARS
              </a>
              
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute w-96 h-96 bg-violet-500/20 blur-3xl rounded-full" />

            <div className="relative w-full max-w-lg rounded-[32px] border border-violet-500/30 bg-zinc-950/80 backdrop-blur-xl p-8 shadow-2xl shadow-violet-900/40">
              <div className="absolute -top-6 -right-6 bg-violet-500 text-white px-5 py-2 rounded-2xl font-black shadow-2xl shadow-violet-500/40 animate-pulse">
                ARS $5000
              </div>
              <img
                src="https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop"
                alt="Gaming Setup"
                className="rounded-2xl w-full h-72 object-cover border border-violet-500/20"
              />

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">FPS</span>
                  <span className="text-violet-400 font-bold">600+</span>
                </div>

                <div className="w-full bg-zinc-800 rounded-full h-3 overflow-hidden">
                  <div className="h-full w-[90%] bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full" />
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="bg-zinc-900 rounded-2xl p-4 border border-violet-500/20 text-center">
                    <h3 className="text-2xl font-black text-violet-400">24/7</h3>
                    <p className="text-zinc-500 text-sm">Online</p>
                  </div>

                  <div className="bg-zinc-900 rounded-2xl p-4 border border-violet-500/20 text-center">
                    <h3 className="text-2xl font-black text-violet-400">128</h3>
                    <p className="text-zinc-500 text-sm">Players</p>
                  </div>

                  <div className="bg-zinc-900 rounded-2xl p-4 border border-violet-500/20 text-center">
                    <h3 className="text-2xl font-black text-violet-400">0ms</h3>
                    <p className="text-zinc-500 text-sm">Lag</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-32 grid md:grid-cols-3 gap-8">
          <div className="rounded-3xl bg-zinc-950 border border-violet-500/20 p-8 hover:border-violet-400 transition">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-2xl font-bold mb-3">Ultra Performance</h3>
            <p className="text-zinc-400">
              Optimización extrema para una experiencia fluida y competitiva.
            </p>
          </div>

          <div className="rounded-3xl bg-zinc-950 border border-violet-500/20 p-8 hover:border-violet-400 transition">
            <div className="text-4xl mb-4">🎮</div>
            <h3 className="text-2xl font-bold mb-3">Gaming Style</h3>
            <p className="text-zinc-400">
              Diseño neon RGB moderno inspirado en setups y esports.
            </p>
          </div>

          <div className="rounded-3xl bg-zinc-950 border border-violet-500/20 p-8 hover:border-violet-400 transition">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold mb-3">Fast Servers</h3>
            <p className="text-zinc-400">
              Infraestructura rápida para juegos online y comunidades.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
