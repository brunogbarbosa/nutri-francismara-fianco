import { LeafIcon } from "./icons";

function ValuesGroup() {
  return (
    <div className="values-group">
      <span>SEM TERRORISMO NUTRICIONAL</span><LeafIcon />
      <span>AUTONOMIA À MESA</span><LeafIcon />
      <span>VIDA REAL E LEVEZA</span><LeafIcon />
    </div>
  );
}

export function ValuesMarquee() {
  return (
    <div className="values-strip" aria-hidden="true" data-motion-zone>
      <div className="values-track" aria-hidden="true">
        <ValuesGroup />
        <ValuesGroup />
      </div>
    </div>
  );
}
