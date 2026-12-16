export function Profile({
  color,
  forged,
  tan,
  index,
}: {
  color: string;
  forged: boolean;
  tan: boolean;
  index: number;
}) {
  return (
    <svg
      viewBox="0 0 700 260"
      role="img"
      aria-label="Concept silhouette with selected paint, wheels and upholstery"
    >
      <defs>
        <linearGradient id="finish" x2="0" y2="1">
          <stop stopColor="white" stopOpacity=".7" />
          <stop offset=".32" stopOpacity="0" />
          <stop offset=".75" stopOpacity=".55" />
          <stop offset="1" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="349" cy="210" rx="330" ry="13" fill="#050506" />
      {[color, "url(#finish)"].map((fill) => (
        <path
          key={fill}
          fill={fill}
          d={
            "M22 184L34 145Q50 131 188 112 " +
            [
              "L310 56Q350 40 448 56L567 101",
              "Q310 4 460 68L567 101",
              "Q335 -4 492 74L567 104",
            ][index] +
            " L662 104L650 132L668 177L600 193L80 194Z"
          }
        />
      ))}
      <path d="M218 111L314 64Q390 44 479 84L429 105Z" fill="#161922" />
      <path
        d="M340 104L375 101L395 71L381 67L363 94Z"
        fill={tan ? "#d79962" : "#505461"}
      />
      <path
        d="M229 173L469 119L420 171ZM40 148L119 132L97 147Z"
        fill="#101117"
      />
      <path stroke="#eee" strokeWidth="4" d="M43 146L110 135" />
      <path stroke="#fa2520" strokeWidth="6" d="M600 116H655" />
      {[153, 546].map((x) => (
        <g key={x} transform={"translate(" + x + " 164)"}>
          <circle r="59" fill="#09090b" />
          <circle r="43" fill="#19191b" stroke="#737375" strokeWidth="3" />
          {Array.from({ length: forged ? 10 : 5 }, (_, i) => (
            <path
              key={i}
              d="M0 0L7 41"
              stroke={forged ? "#cfaa75" : "#a3a3a3"}
              strokeWidth={forged ? 4 : 8}
              transform={"rotate(" + i * (forged ? 36 : 72) + ")"}
            />
          ))}
          <circle r="10" fill="#333" stroke="#999" />
        </g>
      ))}
    </svg>
  );
}
