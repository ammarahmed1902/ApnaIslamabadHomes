"use client";

import { Heart } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "aih:favourite-properties";

type FavoriteButtonProps = {
  propertyId: string;
  propertyTitle: string;
};

let serverFavoritesPromise: Promise<string[] | null> | null = null;

function loadServerFavorites() {
  serverFavoritesPromise ??= fetch("/api/favorites")
    .then(async (response) => {
      if (response.status === 401) return null;
      if (!response.ok) throw new Error("Unable to sync saved properties.");
      const payload = (await response.json()) as { favorites?: { id?: string; propertyId?: string }[] };
      return (payload.favorites ?? []).map((item) => item.propertyId ?? item.id ?? "").filter(Boolean);
    })
    .catch(() => null);
  return serverFavoritesPromise;
}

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

  useEffect(() => {
    let active = true;
    loadServerFavorites().then((serverIds) => {
      if (!active || !serverIds) return;
      const local = readFavorites(window.localStorage.getItem(STORAGE_KEY));
      const merged = [...new Set([...local, ...serverIds])];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      window.dispatchEvent(new Event("aih:favourites-changed"));
    });
    return () => { active = false; };
  }, []);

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
