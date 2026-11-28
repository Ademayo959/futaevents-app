"use client";

import { useState } from "react";
import Link from "next/link";

export default function WaitlistPage() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email submitted:", email);
  };

  return (
    <main
      style={{
        backgroundColor: "#d9f060",
        minHeight: "100vh",
        width: "100%",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        fontFamily: "Bricolage Grotesque, Arial, sans-serif",
      }}
    >
      {/* Nav */}
      <nav style={{ padding: "20px 32px", position: "relative", zIndex: 10 }}>
        <Link
          href="/"
          style={{
            fontWeight: 700,
            fontSize: 15,
            color: "#111111",
            textDecoration: "none",
            letterSpacing: "-0.3px",
          }}
        >
          futaevents
        </Link>
      </nav>

      {/* Main area — cards + center */}
      <div
        style={{
          flex: 1,
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 20px 80px",
          minHeight: 500,
        }}
      >
        {/* ── Card 01 · Tech Talks — top left ── */}
        <div
          style={{
            position: "absolute",
            left: "clamp(20px, 7vw, 100px)",
            top: "clamp(10px, 5vh, 60px)",
          }}
          className="hidden sm:block"
        >
          <div
            style={{
              backgroundColor: "#6B4EFF",
              borderRadius: 20,
              padding: "18px 20px",
              width: "clamp(140px, 13vw, 180px)",
              height: "clamp(170px, 17vw, 220px)",
              transform: "rotate(-8deg)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 8px 32px rgba(107,78,255,0.25)",
            }}
          >
            <span
              style={{
                fontSize: 10,
                fontWeight: 600,
                color: "rgba(255,255,255,0.65)",
                border: "1px solid rgba(255,255,255,0.35)",
                borderRadius: 100,
                padding: "3px 8px",
                width: "fit-content",
              }}
            >
              01
            </span>
            <p style={{ color: "#ffffff", fontWeight: 700, fontSize: 20, lineHeight: 1.2 }}>
              Tech<br />talks
            </p>
          </div>
        </div>

        {/* ── Card 02 · Parties — bottom left ── */}
        <div
          style={{
            position: "absolute",
            left: "clamp(20px, 5vw, 70px)",
            bottom: "clamp(60px, 8vh, 100px)",
          }}
          className="hidden sm:block"
        >
          <div
            style={{
              backgroundColor: "#FF8C38",
              borderRadius: 20,
              padding: "18px 20px",
              width: "clamp(140px, 13vw, 180px)",
              height: "clamp(170px, 17vw, 220px)",
              transform: "rotate(6deg)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 8px 32px rgba(255,140,56,0.25)",
            }}
          >
            <span
              style={{
                fontSize: 10,
                fontWeight: 600,
                color: "rgba(255,255,255,0.65)",
                border: "1px solid rgba(255,255,255,0.35)",
                borderRadius: 100,
                padding: "3px 8px",
                width: "fit-content",
              }}
            >
              02
            </span>
            <p style={{ color: "#ffffff", fontWeight: 700, fontSize: 20, lineHeight: 1.2 }}>
              Parties
            </p>
          </div>
        </div>

        {/* ── Card 03 · Sports — top right ── */}
        <div
          style={{
            position: "absolute",
            right: "clamp(20px, 7vw, 100px)",
            top: "clamp(10px, 5vh, 60px)",
          }}
          className="hidden sm:block"
        >
          <div
            style={{
              backgroundColor: "#111111",
              borderRadius: 20,
              padding: "18px 20px",
              width: "clamp(140px, 13vw, 180px)",
              height: "clamp(170px, 17vw, 220px)",
              transform: "rotate(8deg)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 8px 32px rgba(0,0,0,0.20)",
            }}
          >
            <span
              style={{
                fontSize: 10,
                fontWeight: 600,
                color: "rgba(255,255,255,0.55)",
                border: "1px solid rgba(255,255,255,0.25)",
                borderRadius: 100,
                padding: "3px 8px",
                width: "fit-content",
              }}
            >
              03
            </span>
            <p style={{ color: "#ffffff", fontWeight: 700, fontSize: 20, lineHeight: 1.2 }}>
              Sports
            </p>
          </div>
        </div>

        {/* ── Card 04 · Academic Events — bottom right ── */}
        <div
          style={{
            position: "absolute",
            right: "clamp(20px, 5vw, 70px)",
            bottom: "clamp(60px, 8vh, 100px)",
          }}
          className="hidden sm:block"
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: 20,
              padding: "18px 20px",
              width: "clamp(140px, 13vw, 180px)",
              height: "clamp(170px, 17vw, 220px)",
              transform: "rotate(-5deg)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
            }}
          >
            <span
              style={{
                fontSize: 10,
                fontWeight: 600,
                color: "rgba(0,0,0,0.4)",
                border: "1px solid rgba(0,0,0,0.2)",
                borderRadius: 100,
                padding: "3px 8px",
                width: "fit-content",
              }}
            >
              04
            </span>
            <p style={{ color: "#111111", fontWeight: 700, fontSize: 20, lineHeight: 1.2 }}>
              Academic<br />events
            </p>
          </div>
        </div>

        {/* ── Center content ── */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 20,
            maxWidth: 480,
            width: "100%",
          }}
        >
          {/* Pill */}
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              border: "1px solid rgba(0,0,0,0.25)",
              borderRadius: 100,
              padding: "7px 18px",
              color: "rgba(0,0,0,0.6)",
            }}
          >
            Waiting List
          </span>

          {/* Headline */}
          <h1
            style={{
              fontWeight: 800,
              fontSize: "clamp(44px, 7vw, 72px)",
              lineHeight: 1.05,
              letterSpacing: "-1.5px",
              color: "#111111",
            }}
          >
            Join the waiting<br />list
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: 15,
              color: "rgba(0,0,0,0.6)",
              lineHeight: 1.6,
              maxWidth: 300,
            }}
          >
            Never be the last to hear about an event on campus.
          </p>

          {/* Email form */}
          <form
            onSubmit={handleSubmit}
            style={{ width: "100%", maxWidth: 420, marginTop: 4 }}
          >
            <div
              style={{
                backgroundColor: "#ffffff",
                borderRadius: 100,
                padding: "6px 6px 6px 20px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  fontSize: 14,
                  color: "#111111",
                  fontFamily: "Bricolage Grotesque, Arial, sans-serif",
                }}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: "#111111",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: 100,
                  padding: "12px 24px",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "Bricolage Grotesque, Arial, sans-serif",
                  flexShrink: 0,
                }}
              >
                Join
              </button>
            </div>
          </form>

          {/* Social proof */}
          <p style={{ fontSize: 13, color: "rgba(0,0,0,0.5)", fontWeight: 500 }}>
            500+ students already in
          </p>
        </div>

        {/* Mobile cards (small screens only) */}
        <div
          className="sm:hidden"
          style={{
            position: "absolute",
            bottom: 16,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            gap: 10,
            padding: "0 16px",
            overflowX: "auto",
          }}
        >
          {[
            { num: "01", label: "Tech talks", bg: "#6B4EFF", tc: "#fff", bc: "rgba(255,255,255,0.35)" },
            { num: "02", label: "Parties", bg: "#FF8C38", tc: "#fff", bc: "rgba(255,255,255,0.35)" },
            { num: "03", label: "Sports", bg: "#111111", tc: "#fff", bc: "rgba(255,255,255,0.25)" },
            { num: "04", label: "Academic events", bg: "#ffffff", tc: "#111", bc: "rgba(0,0,0,0.2)" },
          ].map((card) => (
            <div
              key={card.num}
              style={{
                backgroundColor: card.bg,
                borderRadius: 14,
                padding: "12px 14px",
                width: 88,
                height: 100,
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontSize: 9,
                  fontWeight: 600,
                  color: card.tc,
                  opacity: 0.6,
                  border: `1px solid ${card.bc}`,
                  borderRadius: 100,
                  padding: "2px 6px",
                  width: "fit-content",
                }}
              >
                {card.num}
              </span>
              <p style={{ color: card.tc, fontWeight: 700, fontSize: 11, lineHeight: 1.3 }}>
                {card.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
