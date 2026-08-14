"use client";

import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type PropertyGalleryProps = {
  images: string[];
  title: string;
};

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const gallery = images.filter(Boolean);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (dialog && !dialog.open) dialog.showModal();
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((index) =>
          index === null ? null : (index - 1 + gallery.length) % gallery.length,
        );
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((index) =>
          index === null ? null : (index + 1) % gallery.length,
        );
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (dialog?.open) dialog.close();
      const opener = openerRef.current;
      requestAnimationFrame(() => {
        if (opener?.isConnected) opener.focus();
      });
    };
  }, [isOpen, gallery.length]);

  if (gallery.length === 0) return null;

  function showPrevious() {
    setActiveIndex((index) =>
      index === null ? 0 : (index - 1 + gallery.length) % gallery.length,
    );
  }

  function showNext() {
    setActiveIndex((index) =>
      index === null ? 0 : (index + 1) % gallery.length,
    );
  }

  function openGallery(index: number, opener: HTMLButtonElement) {
    openerRef.current = opener;
    setActiveIndex(index);
  }

  function closeGallery() {
    setActiveIndex(null);
  }

  return (
    <>
      <div className="relative sm:hidden">
        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {gallery.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={(event) => openGallery(index, event.currentTarget)}
              aria-label={`Open photo ${index + 1} of ${gallery.length}`}
              className="relative aspect-[4/3] w-[88%] shrink-0 snap-center overflow-hidden rounded-xl bg-[#EAF2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044A1]"
            >
              <Image
                src={image}
                alt={`${title}, photo ${index + 1}`}
                fill
                priority={index === 0}
                sizes="88vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
        <span className="absolute bottom-5 right-3 rounded-full bg-[#001B50]/90 px-3 py-1 text-xs font-bold text-white">
          {gallery.length} photos
        </span>
      </div>

      <div
        className={`relative hidden h-[520px] gap-3 overflow-hidden rounded-2xl sm:grid ${
          gallery.length === 1 ? "grid-cols-1" : "grid-cols-[2fr_1fr]"
        }`}
      >
        <button
          type="button"
          onClick={(event) => openGallery(0, event.currentTarget)}
          aria-label={`Open main photo of ${title}`}
          className="group relative overflow-hidden bg-[#EAF2FF] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white"
        >
          <Image
            src={gallery[0]}
            alt={`${title}, main photo`}
            fill
            priority
            sizes={gallery.length === 1 ? "100vw" : "66vw"}
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
          />
        </button>

        {gallery.length > 1 ? (
          <div className={`grid min-h-0 ${gallery.length === 2 ? "grid-rows-1" : "grid-rows-2 gap-3"}`}>
            {(gallery.length === 2 ? [1] : [1, 2]).map((index, itemIndex, visibleImages) => {
              const image = gallery[index];
              return (
                <button
                  key={index}
                  type="button"
                  onClick={(event) => openGallery(index, event.currentTarget)}
                  aria-label={`Open photo ${index + 1} of ${gallery.length}`}
                  className="group relative overflow-hidden bg-[#EAF2FF] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white"
                >
                  <Image
                    src={image}
                    alt={`${title}, photo ${index + 1}`}
                    fill
                    sizes="34vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  {itemIndex === visibleImages.length - 1 ? (
                    <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#001B50] shadow-lg">
                      <Images aria-hidden="true" className="size-4" />
                      View all {gallery.length} photos
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : (
          <button
            type="button"
            onClick={(event) => openGallery(0, event.currentTarget)}
            className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#001B50] shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Images aria-hidden="true" className="size-4" />
            View photo
          </button>
        )}
      </div>

      {activeIndex !== null ? (
        <dialog
          ref={dialogRef}
          aria-label={`${title} photo gallery`}
          onCancel={(event) => {
            event.preventDefault();
            closeGallery();
          }}
          onClose={closeGallery}
          className="fixed inset-0 z-[100] m-0 hidden h-dvh max-h-none w-screen max-w-none place-items-center overflow-hidden border-0 bg-[#000B22]/95 p-4 backdrop:bg-[#000B22]/95 open:grid sm:p-8"
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeGallery}
            aria-label="Close photo gallery"
            className="absolute right-4 top-4 z-10 inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-8 sm:top-8"
          >
            <X aria-hidden="true" className="size-6" />
          </button>

          <div className="relative h-[78vh] w-full max-w-6xl">
            <Image
              src={gallery[activeIndex]}
              alt={`${title}, photo ${activeIndex + 1} of ${gallery.length}`}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          {gallery.length > 1 ? (
            <>
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#001B50] shadow-lg transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-8"
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#001B50] shadow-lg transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-8"
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </>
          ) : null}

          <p aria-live="polite" className="absolute bottom-4 rounded-full bg-black/40 px-4 py-2 text-sm font-semibold text-white sm:bottom-8">
            {activeIndex + 1} / {gallery.length}
          </p>
        </dialog>
      ) : null}
    </>
  );
}
