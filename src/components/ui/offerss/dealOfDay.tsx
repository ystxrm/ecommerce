import React, { useState, useEffect } from "react";
import "./style/dealOfDay.css";

const TARGET_HOURS = 8;
const TARGET_MINS = 34;
const TARGET_SECS = 27;

const DealOfDay: React.FC = () => {
  const [time, setTime] = useState({
    hours: TARGET_HOURS,
    minutes: TARGET_MINS,
    seconds: TARGET_SECS,
    ms: 12,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { hours, minutes, seconds, ms } = prev;
        ms--;
        if (ms < 0) { ms = 99; seconds--; }
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 0; minutes = 0; seconds = 0; ms = 0; }
        return { hours, minutes, seconds, ms };
      });
    }, 10);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="deal-of-day">
      <div className="deal-of-day__left">
        <span className="deal-of-day__eyebrow">OFERTA DO DIA</span>
        <h2 className="deal-of-day__title">Oferta do dia</h2>
        <p className="deal-of-day__sub">Aproveite! Essa oferta acaba em:</p>
        <div className="deal-of-day__countdown">
          <div className="deal-of-day__time-block">
            <span className="deal-of-day__time-num">{pad(time.hours)}</span>
            <span className="deal-of-day__time-label">Horas</span>
          </div>
          <span className="deal-of-day__sep">:</span>
          <div className="deal-of-day__time-block">
            <span className="deal-of-day__time-num">{pad(time.minutes)}</span>
            <span className="deal-of-day__time-label">Min</span>
          </div>
          <span className="deal-of-day__sep">:</span>
          <div className="deal-of-day__time-block">
            <span className="deal-of-day__time-num">{pad(time.seconds)}</span>
            <span className="deal-of-day__time-label">Seg</span>
          </div>
          <span className="deal-of-day__sep">:</span>
          <div className="deal-of-day__time-block">
            <span className="deal-of-day__time-num">{pad(time.ms)}</span>
            <span className="deal-of-day__time-label">Mil</span>
          </div>
        </div>
      </div>

      <div className="deal-of-day__center">
        <div className="deal-of-day__discount-tag">-45%</div>
        <img
          src="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80"
          alt="Caixa de Som JBL Charge Essential 2"
          className="deal-of-day__product-img"
        />
      </div>

      <div className="deal-of-day__right">
        <span className="deal-of-day__product-category">Áudio</span>
        <h3 className="deal-of-day__product-name">Caixa de Som JBL<br />Charge Essential 2</h3>
        <div className="deal-of-day__rating">
          {"★★★★★".split("").map((s, i) => (
            <span key={i} className="deal-of-day__star full">{s}</span>
          ))}
          <span className="deal-of-day__reviews">(512)</span>
        </div>
        <div className="deal-of-day__pricing">
          <span className="deal-of-day__price">R$ 329,90</span>
          <span className="deal-of-day__original">R$ 599,90</span>
        </div>
        <button className="deal-of-day__buy-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          Comprar agora
        </button>
      </div>
    </section>
  );
};

export default DealOfDay;