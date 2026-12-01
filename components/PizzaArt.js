// Original SVG pizza illustration. `variant` changes the toppings.
const spots = [
  [100, 70], [140, 95], [70, 110], [120, 135], [90, 150], [150, 140], [60, 75], [135, 60], [105, 105], [75, 140],
];

export default function PizzaArt({ variant = "pepperoni", className = "" }) {
  const plain = variant === "plain";
  const veg = variant === "veggie";
  const bbq = variant === "bbq";
  const supreme = variant === "supreme";
  const sauce = bbq ? "#8b3a1a" : "#d6381f";
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={`${variant} pizza`}>
      <defs>
        <radialGradient id={`cheese-${variant}`} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#ffd966" />
          <stop offset="100%" stopColor="#f2b134" />
        </radialGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="5" floodOpacity="0.3" />
        </filter>
      </defs>
      <g filter="url(#shadow)">
        <circle cx="100" cy="100" r="92" fill="#d9954a" />
        <circle cx="100" cy="100" r="92" fill="none" stroke="#c07c34" strokeWidth="3" strokeDasharray="2 6" />
        <circle cx="100" cy="100" r="80" fill={sauce} />
        <circle cx="100" cy="100" r="76" fill={`url(#cheese-${variant})`} />
      </g>
      {/* cheese melt patches */}
      <circle cx="80" cy="85" r="18" fill="#ffe08a" opacity=".6" />
      <circle cx="125" cy="120" r="22" fill="#ffe08a" opacity=".5" />

      {!veg && !bbq && !plain &&
        spots.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="11" fill="#b4281a" />
            <circle cx={x - 2} cy={y - 2} r="3" fill="#d6492f" />
            <circle cx={x + 3} cy={y + 3} r="2" fill="#8f1d12" />
          </g>
        ))}
      {veg &&
        spots.map(([x, y], i) =>
          i % 3 === 0 ? (
            <circle key={i} cx={x} cy={y} r="8" fill="#2f2f2f" /> /* olive */
          ) : i % 3 === 1 ? (
            <rect key={i} x={x - 9} y={y - 4} width="18" height="8" rx="4" fill="#3f9b3f" transform={`rotate(${i * 30} ${x} ${y})`} /> /* pepper */
          ) : (
            <circle key={i} cx={x} cy={y} r="9" fill="#e8d6b8" /> /* mushroom */
          )
        )}
      {bbq &&
        spots.map(([x, y], i) => (
          <rect key={i} x={x - 9} y={y - 7} width="18" height="14" rx="5" fill={i % 2 ? "#e9c58c" : "#f5deb3"} transform={`rotate(${i * 40} ${x} ${y})`} />
        ))}
      {supreme &&
        [[95, 90], [130, 80], [80, 125], [120, 110]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="6" fill="#6b4226" />
        ))}
      {/* basil leaves */}
      {[[100, 100], [115, 75], [78, 98], [128, 128]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="8" ry="4" fill="#2e7d32" transform={`rotate(${i * 50 + 20} ${x} ${y})`} />
      ))}
    </svg>
  );
}
