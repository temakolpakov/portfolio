type Callout = {
  label: string
  side: 'left' | 'right'
  top: string
}

type FigureProps = {
  src: string
  alt: string
  callouts: Callout[]
}

export function Figure({ src, alt, callouts }: FigureProps) {
  return (
    <figure className="figure">
      <div className="figure__frame">
        <span className="figure__plus figure__plus--tl" aria-hidden="true" />
        <span className="figure__plus figure__plus--tr" aria-hidden="true" />
        <span className="figure__plus figure__plus--bl" aria-hidden="true" />
        <span className="figure__plus figure__plus--br" aria-hidden="true" />
        <div className="figure__stage">
          <img src={src} alt={alt} />
          {callouts.map((callout) => (
            <figcaption
              key={callout.label}
              className={`callout callout--${callout.side}`}
              style={{ top: callout.top }}
            >
              <span>{callout.label}</span>
            </figcaption>
          ))}
        </div>
      </div>
    </figure>
  )
}
