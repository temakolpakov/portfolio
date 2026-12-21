type ArcsProps = {
  /** Half of each arc's sweep, in degrees from the horizontal. */
  left: number;
  right: number;
};

/* The ring has radius 100 in its own units; CSS scales the whole drawing to the real radius. */
function arc(reach: number, direction: 1 | -1): string {
  const angle = (reach * Math.PI) / 180;
  const x = (direction * 100 * Math.cos(angle)).toFixed(2);
  const y = (100 * Math.sin(angle)).toFixed(2);
  return `M ${x} -${y} A 100 100 0 0 ${direction === 1 ? 1 : 0} ${x} ${y}`;
}

export function Arcs({ left, right }: ArcsProps) {
  return (
    <svg className="arcs" viewBox="-106 -106 212 212" aria-hidden="true" focusable="false">
      <path d={arc(left, -1)} />
      <path d={arc(right, 1)} />
    </svg>
  );
}
