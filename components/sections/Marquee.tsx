export default function Marquee() {
  const words = ["STRATEGY", "DESIGN", "ENGINEERING", "EXPERIENCE"];
  return <section className="marquee" aria-label="Our disciplines"><div className="marquee-track">{[...words, ...words].map((word, i) => <span key={`${word}-${i}`}>{word}<b> ✳ </b></span>)}</div></section>;
}
