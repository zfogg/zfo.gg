import { useEffect } from "react";

const callUrl = "https://web.ascii-chat.com/call-zach";

export default function Call() {
  useEffect(() => {
    document.title = "Video call me | zfo.gg";
  }, []);

  return (
    <main className="w-full max-w-5xl mx-auto px-4 pb-8">
      <h2 className="pb-2">Video call me anytime.</h2>
      <p className="mb-2">Ring me right here. My phone will buzz and I’ll pick up if I can.</p>
      <p className="mb-5">
        Play with the ascii-chat settings while you wait. See what your face looks like in a
        different palette.
      </p>
      <iframe
        src={callUrl}
        title="ascii-chat video call"
        allow="camera; microphone; autoplay; cross-origin-isolated"
        className="block w-full h-[min(68dvh,40rem)] min-h-112 rounded-lg border border-gray-400"
      />
      <p className="mt-3">
        <a href={callUrl}>Open the call in its own tab</a>
      </p>
    </main>
  );
}
