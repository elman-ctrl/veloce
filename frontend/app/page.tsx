"use client";
import { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { cars, paints } from "../data/cars";
import { quote, usd } from "../lib/price";
import { useGarage } from "../hooks/useGarage";
import { Profile } from "../components/Profile";
export default function Page() {
  const [i, select] = useState(0),
    [paint, setPaint] = useState(0),
    [forged, rims] = useState(false),
    [tan, seats] = useState(false),
    [done, confirm] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const { ids, toggle, temporary } = useGarage();
  const car = cars[i],
    reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.from(".details", { opacity: 0, y: 22, duration: 0.55 });
    });
    return () => ctx.revert();
  }, [i, reduce]);
  function book() {
    confirm(false);
    dialog.current?.showModal();
  }
  return (
    <>
      <header className="flex items-center justify-between">
        <a className="brand" href="#">
          VELOCE
        </a>
        <nav className="flex gap-9">
          <a href="#models">Collection</a>
          <a href="#build">Configure</a>
          <a href="#models">Garage ({ids.length})</a>
        </nav>
        <button className="outlineBtn" onClick={book}>
          Test drive →
        </button>
      </header>
      <main>
        <section className="hero">
          <motion.img
            key={i}
            src={"/" + car.photo + ".jpg"}
            alt={car.make + " " + car.name}
            initial={reduce ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65 }}
          />
          <div className="details">
            <label>
              0{i + 1} / 03　 ━　 {car.make}
            </label>
            <h1>{car.name}</h1>
            <div className="flex stats">
              {[
                [car.power, "Power / PS"],
                [car.sprint, "0–100 / s"],
                [car.speed, "Vmax / km/h"],
              ].map(([n, key]) => (
                <div key={key}>
                  <strong>{n}</strong>
                  <small>{key}</small>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <a className="red" href="#build">
                Configure　 →
              </a>
              <button
                className="outlineBtn heart"
                aria-label="Favorite"
                aria-pressed={ids.includes(i)}
                onClick={() => toggle(i)}
              >
                {ids.includes(i) ? "♥" : "♡"}
              </button>
            </div>
          </div>
          <div className="arrows flex items-center gap-3">
            <button aria-label="Previous" onClick={() => select((i + 2) % 3)}>
              ←
            </button>
            <button aria-label="Next" onClick={() => select((i + 1) % 3)}>
              →
            </button>
            <span>0{i + 1}　/　03</span>
          </div>
        </section>
        <motion.section
          initial={reduce ? false : { y: 24 }}
          whileInView={{ y: 0 }}
          className="blockSection"
          id="models"
        >
          <label>01　 /　 COLLECTION</label>
          <h2>Compare models</h2>
          {temporary && <p>Garage changes are temporary on this browser.</p>}
          <div className="models grid md:grid-cols-3 gap-5">
            {cars.map((c, n) => (
              <article key={c.name}>
                <button
                  className="w-full text-left"
                  aria-pressed={i === n}
                  onClick={() => select(n)}
                >
                  <img src={"/" + c.photo + ".jpg"} alt="" />
                  <strong>{c.name}</strong>
                  <p>
                    {c.power} PS　 {c.sprint} s　 {c.speed} km/h
                  </p>
                </button>
                <div className="flex justify-between">
                  <a href="#build" onClick={() => select(n)}>
                    Build →
                  </a>
                  <button
                    aria-pressed={ids.includes(n)}
                    onClick={() => toggle(n)}
                  >
                    {ids.includes(n) ? "♥ Saved" : "♡ Save"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </motion.section>
        <section className="blockSection" id="build">
          <label>02　 /　 DESIGN STUDIO</label>
          <h2>{car.name}</h2>
          <div className="config grid items-center gap-8">
            <div>
              <Profile
                color={paints[paint][1]}
                forged={forged}
                tan={tan}
                index={i}
              />
              <small>Concept preview · Illustrative proportions</small>
            </div>
            <div>
              <p>
                Paint　 /　 {paints[paint][0]}　 +{usd(paints[paint][2])}
              </p>
              <div className="flex gap-4 py-5">
                {paints.map(([name, color], n) => (
                  <button
                    key={name}
                    className="swatch"
                    aria-label={name}
                    aria-pressed={paint === n}
                    style={{ background: color }}
                    onClick={() => setPaint(n)}
                  />
                ))}
              </div>
              <button
                className="option"
                aria-pressed={forged}
                onClick={() => rims(!forged)}
              >
                Forged wheels　 +$6,200
              </button>
              <button
                className="option"
                aria-pressed={tan}
                onClick={() => seats(!tan)}
              >
                Cognac leather　 +$3,800
              </button>
              <output className="block py-6 text-3xl">
                {usd(quote(car.price, paints[paint][2], forged, tan))}
              </output>
              <button className="red" onClick={book}>
                Request test drive →
              </button>
            </div>
          </div>
        </section>
      </main>
      <footer>
        VELOCE　 /　 Independent concept · Illustrative prices and
        specifications
      </footer>
      <dialog ref={dialog}>
        <button
          className="float-right"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <h3>{car.name} · Test drive</h3>
        <p>Demo only. No data is sent or saved.</p>
        {done ? (
          <p role="status">Demo complete. No appointment booked.</p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              confirm(true);
            }}
          >
            <input
              required
              aria-label="Name"
              placeholder="Full name"
              pattern=".*\S.*"
            />
            <input
              type="email"
              required
              placeholder="Email"
              aria-label="Email"
            />
            <input
              required
              type="date"
              min={new Date().toLocaleDateString("sv-SE")}
              aria-label="Date"
            />
            <button className="red">Preview request</button>
          </form>
        )}
      </dialog>
    </>
  );
}
