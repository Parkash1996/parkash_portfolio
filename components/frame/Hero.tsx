import { Resize } from "./Resize"
import { person, copy } from "@/content/site"
import { Icon, Dots, Orbit } from "@/components/ui/Icons"

export function Hero() {
  const words = person.headline.split(" ")
  return (
    <Resize>
      <div className="browser hero-frame">
        <div className="chrome">
          <Dots />
          <span className="measure">
            <Icon name="width" />
            <span data-readout />
            {copy.unit}
          </span>
          <button aria-label={copy.reset} title={copy.reset}>
            <Icon name="reset" />
          </button>
        </div>
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="role">{person.role}</div>
            <h1>
              {person.name}
              <span aria-hidden="true">.</span>
            </h1>
            <p>
              {words.slice(0, -2).join(" ")} <span>{words.slice(-2).join(" ")}</span>
            </p>
            <div className="actions">
              <a className="button" href="#selected">
                {copy.see}
                <Icon name="down" />
              </a>
              <a className="button outline" href={`mailto:${person.email}`}>
                <Icon name="mail" />
                {copy.email}
              </a>
            </div>
          </div>
          <Orbit />
        </div>
        <div
          className="handle"
          role="slider"
          aria-label={copy.resize}
          aria-valuenow={320}
          tabIndex={0}
        >
          <span>
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
      <div className="hero-note">
        <span>
          <Icon name="globe" size={17} />
          {person.location}
        </span>
        <span>
          <Icon name="width" size={18} />
          {copy.drag}
        </span>
      </div>
    </Resize>
  )
}
