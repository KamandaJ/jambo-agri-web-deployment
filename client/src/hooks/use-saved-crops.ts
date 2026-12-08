import { useCallback, useEffect, useState } from "react";

const storageKey = "jambo-agri-saved-crops";
const changeEventName = "jambo-agri-saved-crops-change";

function readSavedCrops() {
  try {
    const savedValue = window.localStorage.getItem(storageKey);
    if (!savedValue) return [];

    const parsed: unknown = JSON.parse(savedValue);
    return Array.isArray(parsed)
      ? parsed.filter((cropId): cropId is string => typeof cropId === "string")
      : [];
  } catch (error) {
    console.warn("Could not read saved crops from this browser.", error);
    return [];
  }
}

export function useSavedCrops() {
  const [savedCropIds, setSavedCropIds] = useState<string[]>(readSavedCrops);

  useEffect(() => {
    const refreshSavedCrops = () => setSavedCropIds(readSavedCrops());
    window.addEventListener(changeEventName, refreshSavedCrops);
    window.addEventListener("storage", refreshSavedCrops);
    return () => {
      window.removeEventListener(changeEventName, refreshSavedCrops);
      window.removeEventListener("storage", refreshSavedCrops);
    };
  }, []);

  const toggleSavedCrop = useCallback((cropId: string) => {
    const currentSaved = readSavedCrops();
    const nextSaved = currentSaved.includes(cropId)
      ? currentSaved.filter((savedId) => savedId !== cropId)
      : [...currentSaved, cropId];

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(nextSaved));
      window.dispatchEvent(new Event(changeEventName));
    } catch (error) {
      console.error("Could not save this crop in the browser.", error);
      throw error;
    }
  }, []);

  return { savedCropIds, toggleSavedCrop };
}
