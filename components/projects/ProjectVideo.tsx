"use client";
import { useRef } from "react";

type Props = {src: string; poster: string; title: string; action: string; portrait: boolean};

export default function ProjectVideo({src, poster, title, action, portrait}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  function open() {
    const box = dialog.current;
    const video = player.current;
    if (!box || !video || box.open) return;
    video.src = src;
    box.showModal();
    void video.play().catch(() => undefined);
  }
  function clear() {
    const video = player.current;
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
    trigger.current?.focus();
  }
  return <div className="pt-2">
    <button ref={trigger} type="button" onClick={open} aria-label={action + ": " + title}
      className="rounded-full border border-blue-300/50 px-4 py-2 text-sm font-medium text-blue-100 hover:bg-blue-400/15">
      <span aria-hidden="true">▶ </span>{action}
    </button>
    <dialog ref={dialog} onClose={clear} aria-label={title} className="m-auto w-[min(94vw,62rem)] max-h-[92dvh] overflow-auto rounded-2xl border border-white/15 bg-[#10131A] p-4 text-white backdrop:bg-black/80">
      <div className="mb-3 flex items-center justify-between gap-4"><h4 className="font-semibold">{title}</h4>
        <form method="dialog"><button className="rounded border border-white/30 px-3 py-1" autoFocus>Close</button></form>
      </div>
      <video ref={player} controls playsInline preload="none" poster={poster} aria-label={title}
        className={portrait ? "mx-auto block max-h-[70dvh] max-w-full rounded-lg bg-black" : "block max-h-[70dvh] w-full rounded-lg bg-black"} />
      <a className="mt-3 block text-sm text-blue-200 underline" href={src}>Open the video separately</a>
    </dialog>
  </div>;
}
