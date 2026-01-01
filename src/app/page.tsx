'use client';

import Image from 'next/image';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useMemo, useRef } from 'react';

type SpotlightItem = {
  name: string;
  description: string;
  price: string;
  note: string;
};

type AccessoryItem = {
  name: string;
  description: string;
  price: string;
};

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const pageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      easing: (t) => 1 - Math.pow(1 - t, 1.45),
    });

    let frame = requestAnimationFrame(function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!pageRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from("[data-animate='hero-word']", {
        opacity: 0,
        y: 70,
        rotate: 8,
        duration: 1.25,
        ease: 'elastic.out(1, 0.7)',
        stagger: 0.12,
      });

      gsap.from("[data-animate='hero-tagline']", {
        opacity: 0,
        y: 30,
        duration: 1.1,
        delay: 0.35,
        ease: 'power3.out',
      });

      gsap.from("[data-animate='hero-cta']", {
        opacity: 0,
        y: 20,
        duration: 0.9,
        delay: 0.6,
        ease: 'power3.out',
      });

      gsap.utils.toArray<HTMLElement>("[data-animate='section-heading']").forEach((heading) => {
        gsap.from(heading, {
          scrollTrigger: {
            trigger: heading,
            start: 'top 80%',
          },
          opacity: 0,
          y: 40,
          rotate: -2,
          duration: 1,
          ease: 'power3.out',
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-animate='card']").forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
          opacity: 0,
          y: 80,
          duration: 1,
          ease: 'power3.out',
          delay: index * 0.05,
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const weeklyWigs = useMemo<SpotlightItem[]>(
    () => [
      {
        name: 'Velvet Sunset Bob',
        description: 'Copper ombré bob with disco volume and velvet-soft fibers.',
        price: '$189',
        note: 'Limited run · heat-safe',
      },
      {
        name: 'Electric Groove Shag',
        description: 'Layered shag with electric saffron bangs and midnight roots.',
        price: '$224',
        note: 'Backstage favorite',
      },
      {
        name: 'Mellow Honey Waves',
        description: 'Waist-length honey waves with bohemian plaits and gloss finish.',
        price: '$205',
        note: 'Best seller',
      },
    ],
    [],
  );

  const accessories = useMemo<AccessoryItem[]>(
    () => [
      {
        name: 'Chrome Soul Picks',
        description: 'Wide-tooth afro picks with mirrored chrome finish.',
        price: '$28',
      },
      {
        name: 'Boogie Wrap Scarves',
        description: 'Set of three silk scarves in lava lamp gradients.',
        price: '$42',
      },
      {
        name: 'Studio Shine Mist',
        description: 'Lightweight sheen mist with frizz control for night-long shine.',
        price: '$32',
      },
    ],
    [],
  );

  return (
    <div ref={pageRef}>
      <main>
        <section className="hero">
          <div className="hero__overlay" />
          <div className="hero__media">
            <Image
              src="/hero-banner.png"
              alt="1970s inspired wig model collage"
              fill
              priority
              sizes="100vw"
              className="hero__image"
            />
          </div>
          <div className="hero__content section-shell">
            <span className="pill" data-animate="hero-tagline">
              Since 1976
            </span>
            <h1 className="hero__headline">
              <span data-animate="hero-word">Morries</span>
              <span data-animate="hero-word">Wig</span>
              <span data-animate="hero-word">Shop</span>
            </h1>
            <p className="hero__subhead" data-animate="hero-tagline">
              Slide into a velvet-smooth experience packed with curated wigs, soulful styling, and the kind of
              groove only Morries can deliver.
            </p>
            <div className="hero__cta" data-animate="hero-cta">
              <a className="hero__button" href="#weekly-wigs">
                Browse This Week&apos;s Wigs
              </a>
              <a className="hero__link" href="#dunks-pick">
                Meet Dunks&apos; Pick
              </a>
            </div>
          </div>
        </section>

        <section id="weekly-wigs" className="section-shell">
          <div className="section-header">
            <span className="pill">Fresh drop</span>
            <h2 className="section-heading" data-animate="section-heading">
              This Week&apos;s Wigs
            </h2>
          </div>
          <div className="flow-grid">
            {weeklyWigs.map((wig) => (
              <article key={wig.name} className="retro-card wig-card" data-animate="card">
                <div className="wig-card__halo" />
                <header>
                  <h3>{wig.name}</h3>
                  <p className="wig-card__note">{wig.note}</p>
                </header>
                <p className="wig-card__description">{wig.description}</p>
                <div className="wig-card__footer">
                  <span className="wig-card__price">{wig.price}</span>
                  <button className="wig-card__button" type="button">
                    Reserve
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="dunks-pick" className="section-shell">
          <div className="section-header">
            <span className="pill" data-animate="hero-tagline">
              Dunks says don&apos;t miss this
            </span>
            <h2 className="section-heading" data-animate="section-heading">
              Dunks&apos; Wig Pick of the Week
            </h2>
          </div>
          <article className="retro-card dunk-card" data-animate="card">
            <div className="dunk-card__grid">
              <div className="dunk-card__copy">
                <h3>The Starfire Crown</h3>
                <p>
                  A blazing tangerine crown with cascading curls and a hidden flex band for sunrise-to-midnight comfort.
                  Styled with retro roller lift and finished with cosmic shimmer.
                </p>
                <ul className="dunk-card__list">
                  <li>Hand-tied lace front for a seamless hairline</li>
                  <li>Heat-friendly fibers up to 375°F</li>
                  <li>Comes with Dunks&apos; signature satin storage pouch</li>
                </ul>
                <div className="dunk-card__footer">
                  <span className="dunk-card__price">$268</span>
                  <span className="sticker">Pick of the Week</span>
                </div>
              </div>
              <div className="dunk-card__visual">
                <div className="dunk-card__burst" />
                <div className="dunk-card__swirl" />
                <div className="dunk-card__tag">
                  <span>Ultra Luxe</span>
                </div>
              </div>
            </div>
          </article>
        </section>

        <section id="accessories" className="section-shell">
          <div className="section-header">
            <span className="pill">Stay polished</span>
            <h2 className="section-heading" data-animate="section-heading">
              Accessories &amp; Finishing Touches
            </h2>
          </div>
          <div className="accessories-grid">
            {accessories.map((item) => (
              <article key={item.name} className="retro-card accessory-card" data-animate="card">
                <header>
                  <h3>{item.name}</h3>
                </header>
                <p>{item.description}</p>
                <div className="accessory-card__footer">
                  <span>{item.price}</span>
                  <button className="accessory-card__button" type="button">
                    Add to Set
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
