"use client";

import Image from "next/image";
import { useState } from "react";

export default function PortraitNote() {
  const [wobbleId, setWobbleId] = useState(0);

  return (
    <figure className="portrait-note">
      <button
        key={wobbleId}
        className="portrait-trigger"
        onClick={() => setWobbleId((id) => id + 1)}
        type="button"
        aria-label="Goyangkan potret Shaq"
      >
        <Image
          className="portrait"
          src="/images/MyPhoto.png"
          alt="Portrait of Shaq"
          width={1005}
          height={1146}
          priority
        />
      </button>
      <Image
        className="portrait-pin"
        src="/images/Glossy Red Push Pin Head.png"
        alt=""
        width={1006}
        height={880}
      />
      <figcaption>Web Development &middot; Software Engineering &middot; AI Integration</figcaption>
    </figure>
  );
}
