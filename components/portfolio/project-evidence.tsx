import Image from "next/image";
import { ArrowDown, ArrowRight, Gamepad2, Radio, Server } from "lucide-react";

const realtimeSteps = [
  { name: "Send input", detail: "A player sends an action over WebSocket.", icon: Gamepad2 },
  { name: "Validate on tick", detail: "The game server validates the input and advances the simulation.", icon: Server },
  { name: "Publish state", detail: "Clients receive the authoritative state for the match.", icon: Radio },
];

export function RealtimeFlow({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={compact ? "realtime-flow realtime-flow--compact" : "realtime-flow"}>
      <ol aria-label="How a player action moves through NebulaRealtime">
        {realtimeSteps.map(({ name, detail, icon: Icon }, index) => (
          <li key={name}>
            <Icon size={22} aria-hidden="true" />
            <div><strong>{name}</strong>{compact ? null : <p>{detail}</p>}</div>
            {index < realtimeSteps.length - 1 ? <ArrowRight className="flow-arrow" size={16} aria-hidden="true" /> : null}
          </li>
        ))}
      </ol>
      {compact ? null : (
        <figcaption className="realtime-branches">
          <span><strong>Across servers</strong> Redis coordinates matchmaking and messaging.</span>
          <span><strong>After a match</strong> Background workers persist match history in PostgreSQL.</span>
        </figcaption>
      )}
    </figure>
  );
}

export function FasteroidSteering() {
  return (
    <section className="case-evidence" aria-labelledby="fasteroid-steering">
      <h2 id="fasteroid-steering">What a tap changes</h2>
      <div className="frame-comparison">
        <figure>
          <Image src="/portfolio/media/fasteroid-straight.webp" alt="Fasteroid meteor with a straight trail as obstacles approach" width={1140} height={600} sizes="(max-width: 620px) 94vw, 42vw" />
          <figcaption><strong>Approach</strong> The trail shows the meteor’s current direction.</figcaption>
        </figure>
        <figure>
          <Image src="/portfolio/media/fasteroid-turn.webp" alt="Fasteroid meteor after it changes course, leaving a diagonal trail" width={1140} height={600} sizes="(max-width: 620px) 94vw, 42vw" />
          <figcaption><strong>Steer</strong> A change of direction opens a route through the obstacles.</figcaption>
        </figure>
      </div>
      <p className="evidence-note">Two frames from the studio gameplay preview. The full clip is at the top of this page.</p>
    </section>
  );
}

export function DocOrbitExample() {
  return (
    <section className="case-evidence" aria-labelledby="docorbit-example">
      <h2 id="docorbit-example">Where the documentation search stopped</h2>
      <div className="docorbit-example">
        <ol aria-label="GitHub OAuth walkthrough from the original recording">
          <li><strong>Ask</strong><p>Find GitHub OAuth setup instructions in a project using <code>docorbit@^0.2.2</code>.</p><ArrowDown aria-hidden="true" size={16} /></li>
          <li><strong>Retrieve</strong><p>The index surfaced GitHub REST documentation, including the version header.</p><ArrowDown aria-hidden="true" size={16} /></li>
          <li><strong>Check the gap</strong><p>The recording shows the coding assistant looking for the OAuth-flow page after it did not appear in the index.</p></li>
        </ol>
        <figure>
          <Image src="/portfolio/media/projects/docorbit-recording-still.webp" alt="DocOrbit recording showing the package version and the coding assistant checking which GitHub pages were indexed" width={1064} height={640} sizes="(max-width: 720px) 94vw, 48vw" />
          <figcaption>Still from the original recording at 2:43.</figcaption>
        </figure>
      </div>
      <p className="evidence-note">DocOrbit also provides contract checks for endpoints and parameters. This recording illustrates the documentation lookup.</p>
    </section>
  );
}
