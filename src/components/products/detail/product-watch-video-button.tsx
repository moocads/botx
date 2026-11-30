"use client";

import { useRef } from "react";
import { Play, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

type ProductWatchVideoButtonProps = {
  closeLabel: string;
  label: string;
  videoUrl: string;
};

export function ProductWatchVideoButton({
  closeLabel,
  label,
  videoUrl,
}: ProductWatchVideoButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  function open() {
    dialogRef.current?.showModal();
    void videoRef.current?.play();
  }

  function close() {
    videoRef.current?.pause();
    dialogRef.current?.close();
  }

  return (
    <>
      <button type="button" onClick={open} className={buttonVariants({ size: "lg" })}>
        {label}
        <Play aria-hidden="true" />
      </button>
      <dialog
        ref={dialogRef}
        aria-label={label}
        className="fixed inset-0 z-50 m-auto w-[min(960px,calc(100%-2rem))] overflow-visible rounded-xl bg-black p-0 text-white backdrop:bg-neutral-950/80"
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        onClose={() => videoRef.current?.pause()}
      >
        <button
          type="button"
          aria-label={closeLabel}
          onClick={close}
          className="absolute -top-12 right-0 grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
        >
          <X aria-hidden="true" />
        </button>
        <video ref={videoRef} className="aspect-video w-full rounded-xl" controls playsInline>
          <source src={videoUrl} type="video/mp4" />
        </video>
      </dialog>
    </>
  );
}
