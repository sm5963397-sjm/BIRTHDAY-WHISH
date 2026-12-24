import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Volume2, VolumeX } from "lucide-react";
import { Entrance } from "@/components/birthday/Entrance";
import { Celebration } from "@/components/birthday/Celebration";
import { Memories } from "@/components/birthday/Memories";
import { Messages } from "@/components/birthday/Messages";
import { Letter } from "@/components/birthday/Letter";
import { FinalCake } from "@/components/birthday/FinalCake";
import { startTune, stopTune } from "@/lib/birthday-tune";
import { confettiBlast } from "@/lib/party";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday, Jayant 🎁" },
      { name: "description", content: "Hey Jayant… wait, don't leave. Someone made you a birthday surprise." },
      { property: "og:title", content: "Happy Birthday, Jayant 🎁" },
      { property: "og:description", content: "Hey Jayant… wait, don't leave. Someone made you a birthday surprise." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Phase = "locked" | "opening" | "open";

function Index() {
  const [phase, setPhase] = useState<Phase>("locked");
  const [music, setMusic] = useState(false);

  useEffect(() => stopTune, []);

  const open = () => {
    setPhase("opening");
    setMusic(true);
    startTune();
    void confettiBlast();
    window.setTimeout(() => setPhase("open"), 900);
  };

  const toggleMusic = () => {
    if (music) stopTune();
    else startTune();
    setMusic(!music);
  };

  return (
    <main className="min-h-svh">
      {phase !== "open" ? <Entrance leaving={phase === "opening"} onOpen={open} /> : null}
      {phase === "opening" ? <div className="flash" /> : null}
      {phase !== "locked" ? (
        <>
          <Celebration />
          <Memories />
          <Messages />
          <Letter />
          <FinalCake />
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={music ? "Mute music" : "Play music"}
            className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-gold/50 bg-card/80 px-4 py-3 font-display text-xs font-semibold text-gold shadow-xl backdrop-blur-md transition hover:bg-gold hover:text-primary-foreground"
          >
            {music ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
            {music ? "Music on" : "Music off"}
          </button>
        </>
      ) : null}
    </main>
  );
}
