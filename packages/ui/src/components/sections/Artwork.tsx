"use client";

export function Artwork({ kind }: { kind: string }) {
  return (
    <div className={`st-art st-${kind}`} aria-hidden="true">
      {kind === "swell" ? (
        <>
          <div className="st-swell-ring" />
          <span>swell</span>
          <small>Find your own frequency.</small>
        </>
      ) : kind === "forma" ? (
        <>
          <div className="st-block b1" />
          <div className="st-block b2" />
          <div className="st-block b3" />
          <span>forma.</span>
        </>
      ) : kind === "other" ? (
        <>
          <div className="st-orb" />
          <span>
            OTHER
            <br />
            WORLD
          </span>
          <small>Go somewhere unexpected.</small>
        </>
      ) : (
        <>
          <div className="st-speaker">
            <i />
            <i />
          </div>
          <span>mono</span>
          <small>Nothing between you and sound.</small>
        </>
      )}
    </div>
  );
}
