"use client";

import { Heart } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "aih:favourite-properties";

type FavoriteButtonProps = {
  propertyId: string;
  propertyTitle: string;
};

function readFavorites(stored?: string | null): string[] {
  try {
    const parsed: unknown = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener("aih:favourites-changed", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener("aih:favourites-changed", onStoreChange);
  };
}

function getSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
}

function getServerSnapshot() {
  return "[]";
}

export function FavoriteButton({
  propertyId,
  propertyTitle,
}: FavoriteButtonProps) {
  const [syncMessage, setSyncMessage] = useState("");
  const serializedFavorites = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const isFavorite = readFavorites(serializedFavorites).includes(propertyId);

  async function toggleFavorite() {
    const favorites = readFavorites(serializedFavorites);
    const nextFavorites = favorites.includes(propertyId)
      ? favorites.filter((id) => id !== propertyId)
      : [...favorites, propertyId];

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextFavorites));
    window.dispatchEvent(new Event("aih:favourites-changed"));
    setSyncMessage("");

    const response = await fetch(
      isFavorite ? `/api/favorites/${encodeURIComponent(propertyId)}` : "/api/favorites",
      isFavorite
        ? { method: "DELETE" }
        : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ propertyId }) },
    ).catch(() => null);

    if (!response || (response.status !== 401 && !response.ok)) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
      window.dispatchEvent(new Event("aih:favourites-changed"));
      setSyncMessage("Could not update your saved properties.");
    } else if (response.status === 401) {
      setSyncMessage("Saved on this device. Sign in to sync it with your account.");
    }
  }

  return (
    <button
      type="button"
      onClick={toggleFavorite}
      aria-pressed={isFavorite}
      aria-label={`${isFavorite ? "Remove" : "Save"} ${propertyTitle} ${
        isFavorite ? "from" : "to"
      } favourites`}
      className="inline-flex size-10 items-center justify-center rounded-full border border-white/70 bg-white/95 text-[#001B50] shadow-sm transition hover:scale-105 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <Heart
        aria-hidden="true"
        className={`size-5 ${isFavorite ? "fill-[#0044A1] text-[#0044A1]" : ""}`}
      />
      <span className="sr-only" aria-live="polite">{syncMessage}</span>
    </button>
  );
}
