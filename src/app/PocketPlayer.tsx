import { useEffect } from "react";

// The player is a self-contained page in public/pocket-player/index.html.
// It is framed here so /pocket-player works in dev and behind the SPA rewrite.
export default function PocketPlayer() {
  useEffect(() => {
    const prev = document.title;
    document.title = "dazy 44";
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <iframe
      src="/pocket-player/index.html"
      title="dazy 44 pocket player"
      allow="autoplay"
      className="fixed inset-0 h-full w-full border-0 bg-[#08090c]"
      ref={(el) => el?.focus()}
      onLoad={(e) => e.currentTarget.contentWindow?.focus()}
    />
  );
}
