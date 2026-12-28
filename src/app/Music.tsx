import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import imgSleepingBoys from "@/imports/MaskGroup/sleepingboys.jpg";

const YOUTUBE_ID = "QWXngdpe8Co";
const SPOTIFY_URL = "https://open.spotify.com/artist/20PjwBPVaxFWUmtgHTEtHn";

const serif = { fontFamily: "'Instrument Serif', serif" } as const;

function NoiseOverlay() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-50 opacity-[0.03]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        backgroundSize: "128px 128px",
      }}
    />
  );
}

function OutLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-4 decoration-black/30 hover:decoration-black transition-colors"
    >
      {children}
    </a>
  );
}

export default function Music() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen" style={{ background: "#fafaf8" }}>
      <NoiseOverlay />

      <header className="w-full border-b border-black/10">
        <div className="flex items-center justify-between px-4 md:px-8 py-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-black/45 hover:text-black transition-colors"
          >
            <ArrowLeft className="size-3.5" strokeWidth={1.5} />
            Back
          </Link>
          <span className="text-sm text-black/60" style={{ ...serif, fontStyle: "italic" }}>
            grace janusz
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-black/40">
            {new Date().getFullYear()}
          </span>
        </div>

        <div className="px-4 md:px-8 pb-8 pt-4 border-t border-black/10">
          <h1
            className="leading-none text-black"
            style={{ ...serif, fontSize: "clamp(3rem, 10vw, 7rem)", fontStyle: "italic" }}
          >
            Music
          </h1>
        </div>
      </header>

      <main className="px-4 md:px-8 py-10 md:py-14 max-w-3xl mx-auto w-full flex flex-col gap-16 md:gap-20">
        {/* wheresthedj? */}
        <section>
          <h2
            className="leading-none text-black mb-6"
            style={{ ...serif, fontSize: "clamp(2.25rem, 6vw, 3.75rem)" }}
          >
            wheresthedj?
          </h2>

          <div className="relative w-full aspect-video border border-black/15 bg-black mb-8">
            <iframe
              className="absolute inset-0 size-full"
              src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}`}
              title="wheresthedj?"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div
            className="flex flex-col gap-5 text-black/80 leading-relaxed"
            style={{ ...serif, fontSize: "clamp(1.1rem, 2vw, 1.3rem)" }}
          >
            <p>
              This piece was made entirely (well, mostly) by algorithms. I created an algorithm
              that, when given an image, outputs code in the language Ruby. This code is meant for
              Sonic Pi, a live-coding music environment used to perform DJ sets in real time.
            </p>
            <p>
              I only intervened in two parts: choosing the images, and recording the set. The set
              was performed at 10:30 am on a gloomy Wednesday morning, to an audience of two
              people.
            </p>
            <p>
              For over two years, I've spent every Wednesday night alone in an attic DJing techno
              on FM radio for listeners who will probably never call in. This project asks what
              happens when I step away from the decks and let my photography play the set
              instead. Can an algorithm capture the true artistry of DJing, a craft built on reading the room
              and feeling the emotion behind the music, not just matching beats? The result
              is <em>wheresthedj?</em>, an autonomous DJ set where the computer takes over the
              booth.
            </p>
          </div>

          <div className="my-10 flex items-center justify-center gap-3 text-black/25" aria-hidden>
            <span className="h-px w-10 bg-black/15" />
            <span className="font-mono text-[10px] tracking-[0.3em]">✳</span>
            <span className="h-px w-10 bg-black/15" />
          </div>

          <div
            className="flex flex-col gap-5 text-black/80 leading-relaxed"
            style={{ ...serif, fontSize: "clamp(1.1rem, 2vw, 1.3rem)" }}
          >
            <p>
              I believe my commitment to this piece can be easily described in a story. On my way
              to record the performance in my office on 53rd street, balancing my bike's handle in
              one hand and all the equipment that I needed to film in the other, I accidentally hit
              a parked car (with my body) (there was no dent) (I think). Determined to finish this
              piece, to bring to fruition something I had been dwelling on for years at this point
              and only now given the opportunity to experiment with it, I got my bike back
              vertical, gathered my things and biked (albeit a little more carefully this time)
              straight to my office to film.
            </p>
            <p>
              I will not lie, rarely do I ever feel truly proud of a work of art I have made. This
              piece is not an exception to that rule. Not because I didn't try hard enough or it
              isn't artistic 'enough' in my eyes. Rather because I want to keep going. I want to
              iterate and iterate and make it more. This piece opened a can of worms for me.
            </p>
            <p>Enough of my rambling, I hope you enjoy and my slight fender bender was worth it.</p>
          </div>

          <div className="mt-8 flex flex-col items-start gap-3">
            <a
              href={`https://youtu.be/${YOUTUBE_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-black/45 hover:text-black transition-colors"
            >
              Watch on YouTube
              <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
            </a>
            <a
              href="https://github.com/gracejanusz/img-sonicpi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-black/45 hover:text-black transition-colors"
            >
              See how I did it
              <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </section>

        {/* sleepingboys */}
        <section className="border-t border-black/10 pt-12 md:pt-16">
          <h2
            className="leading-none text-black mb-8"
            style={{ ...serif, fontSize: "clamp(2.25rem, 6vw, 3.75rem)" }}
          >
            sleepingboys
          </h2>

          <div className="grid md:grid-cols-[1fr_1.1fr] gap-8 md:gap-10 items-start">
            <a
              href={SPOTIFY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border border-black/15 hover:border-black transition-colors"
            >
              <img
                src={imgSleepingBoys}
                alt="sleepingboys"
                className="w-full aspect-square object-cover"
              />
              <div
                className="flex items-center justify-between px-4 py-3 font-mono text-[10px] uppercase tracking-[0.3em] text-black/45 group-hover:text-black transition-colors"
                style={{ background: "#f5f4f0" }}
              >
                Listen on Spotify
                <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
              </div>
            </a>

            <div
              className="flex flex-col gap-5 text-black/80 leading-relaxed"
              style={{ ...serif, fontSize: "clamp(1.1rem, 2vw, 1.3rem)" }}
            >
              <p>
                <em>sleepingboys</em> is my show on{" "}
                <OutLink href="https://whpk.org">WHPK 88.5 FM</OutLink>, the University of
                Chicago's community radio station. Every Wednesday night for over two years I've
                climbed up to the attic studio and played electronic and techno sets live on air.
              </p>
              <p>
                It's also the name of my music project, where I release songs that are completely
                self-produced. You can find them on{" "}
                <OutLink href={SPOTIFY_URL}>Spotify</OutLink>, or anywhere you listen to music.
              </p>
            </div>
          </div>
        </section>
        {/* dazy 44 */}
        <section className="border-t border-black/10 pt-12 md:pt-16">
          <h2
            className="leading-none text-black mb-8"
            style={{ ...serif, fontSize: "clamp(2.25rem, 6vw, 3.75rem)" }}
          >
            dazy 44
          </h2>

          <iframe
            src="/pocket-player/index.html"
            title="dazy 44 pocket player"
            allow="autoplay"
            loading="lazy"
            className="block w-full h-[770px] border border-black/15 bg-[#08090c]"
          />

          <Link
            to="/pocket-player"
            className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-black/45 hover:text-black transition-colors"
          >
            Open full screen
            <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
          </Link>
        </section>
      </main>

      <footer className="border-t border-black/10 px-4 md:px-8 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <p
          className="text-black leading-none"
          style={{ ...serif, fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)", fontStyle: "italic" }}
        >
          Grace Janusz
        </p>
        <Link
          to="/"
          className="font-mono text-[10px] uppercase tracking-[0.3em] text-black/40 hover:text-black transition-colors"
        >
          ← Return home
        </Link>
      </footer>
    </div>
  );
}
