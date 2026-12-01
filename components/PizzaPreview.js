// Live pizza drawing for the builder. Original SVG artwork.
// picks = { "Pepperoni": "whole" | "left" | "right" }

function spiral(n, offset) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const r = 66 * Math.sqrt((i + 0.5) / n);
    const t = i * 2.399963 + offset; // golden angle spreads pieces evenly
    pts.push([100 + r * Math.cos(t), 100 + r * Math.sin(t), i]);
  }
  return pts;
}

const hash = (s) => [...s].reduce((a, c) => a + c.charCodeAt(0), 0);

function Piece({ name, x, y, i }) {
  const rot = (i * 47) % 180;
  const tf = `rotate(${rot} ${x} ${y})`;
  switch (name) {
    case "Pepperoni":
      return (<g><circle cx={x} cy={y} r="8.5" fill="#b4281a" /><circle cx={x - 2} cy={y - 2} r="2.5" fill="#d6492f" /></g>);
    case "Sausage":
      return <circle cx={x} cy={y} r="5" fill="#8a5a3c" />;
    case "Bacon":
      return <rect x={x - 9} y={y - 2.5} width="18" height="5" rx="2" fill="#c2603a" transform={tf} />;
    case "Ham":
      return <rect x={x - 7} y={y - 6} width="14" height="12" rx="3" fill="#f0a0a0" transform={tf} />;
    case "Grilled Chicken":
      return <rect x={x - 7} y={y - 5} width="14" height="10" rx="4" fill="#ecd3a5" transform={tf} />;
    case "Beef":
      return <circle cx={x} cy={y} r="3.5" fill="#5a3a2a" />;
    case "Mushrooms":
      return <ellipse cx={x} cy={y} rx="7" ry="5.5" fill="#e8d6b8" stroke="#b79c76" strokeWidth="1" transform={tf} />;
    case "Onions":
      return <circle cx={x} cy={y} r="6" fill="none" stroke="#c9a0dc" strokeWidth="2" />;
    case "Green Peppers":
      return <path d={`M${x - 8} ${y} q8 -9 16 0`} fill="none" stroke="#3f9b3f" strokeWidth="3" strokeLinecap="round" transform={tf} />;
    case "Black Olives":
      return <circle cx={x} cy={y} r="5" fill="none" stroke="#2b2b2b" strokeWidth="3" />;
    case "Tomatoes":
      return <circle cx={x} cy={y} r="6.5" fill="#e04b3a" stroke="#b83325" strokeWidth="1" />;
    case "Spinach":
      return <ellipse cx={x} cy={y} rx="7" ry="3.5" fill="#2e7d32" transform={tf} />;
    case "Jalapeños":
      return <circle cx={x} cy={y} r="5" fill="#9ccc65" stroke="#558b2f" strokeWidth="1.5" />;
    case "Pineapple":
      return <rect x={x - 5} y={y - 5} width="10" height="10" rx="2" fill="#ffd54a" stroke="#f0b400" strokeWidth="1" transform={tf} />;
    default:
      return null;
  }
}

export default function PizzaPreview({ crust, sauce, sauceAmt, cheeseAmt, picks, className = "" }) {
  const sauceFill = sauce.color;
  const sauceOpacity = sauce.id === "none" ? 0 : sauceAmt === "light" ? 0.6 : 1;
  const cheeseOpacity = cheeseAmt === "none" ? 0 : cheeseAmt === "light" ? 0.55 : 0.95;
  const R = crust.sauceR;

  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Your pizza preview">
      <defs>
        <radialGradient id="pv-cheese" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#ffd966" />
          <stop offset="100%" stopColor="#f2b134" />
        </radialGradient>
        <filter id="pv-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="5" floodOpacity="0.3" />
        </filter>
        <clipPath id="pv-left"><rect x="0" y="0" width="100" height="200" /></clipPath>
        <clipPath id="pv-right"><rect x="100" y="0" width="100" height="200" /></clipPath>
      </defs>

      <g filter="url(#pv-shadow)">
        <circle cx="100" cy="100" r="92" fill={crust.color} />
        {crust.stuffed && <circle cx="100" cy="100" r="87" fill="none" stroke="#ffd966" strokeWidth="4" strokeDasharray="10 4" />}
        <circle cx="100" cy="100" r="92" fill="none" stroke="#00000022" strokeWidth="2" />
        <circle cx="100" cy="100" r={R} fill="#e9b85a" />
        <circle cx="100" cy="100" r={R} fill={sauceFill} opacity={sauceOpacity} />
        <circle cx="100" cy="100" r={R - 3} fill="url(#pv-cheese)" opacity={cheeseOpacity} />
      </g>
      {cheeseAmt === "extra" && (
        <g opacity=".5">
          <circle cx="75" cy="85" r="16" fill="#fff3b0" />
          <circle cx="125" cy="115" r="20" fill="#fff3b0" />
          <circle cx="110" cy="70" r="12" fill="#fff3b0" />
        </g>
      )}

      {Object.entries(picks).map(([name, where]) => {
        const all = spiral(18, hash(name));
        const pts = where === "whole" ? all : all.filter(([x]) => (where === "left" ? x <= 100 : x > 100));
        return (
          <g key={name}>
            {pts.map(([x, y, i]) => <Piece key={i} name={name} x={x} y={y} i={i} />)}
          </g>
        );
      })}
    </svg>
  );
}
