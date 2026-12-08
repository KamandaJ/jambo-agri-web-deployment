import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface DataSaverContextValue {
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
}

const DataSaverContext = createContext<DataSaverContextValue | null>(null);
const preferenceKey = "jambo-agri-data-saver";

function getInitialPreference() {
  if (typeof window === "undefined") return false;

  try {
    const preference = window.localStorage.getItem(preferenceKey);
    if (preference === "on") return true;
    if (preference === "off") return false;
  } catch (error) {
    console.warn("Could not read the data-saver preference.", error);
  }

  const connection = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  return connection.connection?.saveData ?? false;
}

function updateFontLoading(enabled: boolean) {
  const existingFontLink = document.getElementById("google-fonts");
  if (enabled) {
    existingFontLink?.remove();
    document
      .querySelectorAll('link[data-optional-font-preconnect="true"]')
      .forEach((link) => link.remove());
    return;
  }

  if (existingFontLink) return;

  for (const origin of [
    "https://fonts.googleapis.com",
    "https://fonts.gstatic.com",
  ]) {
    const preconnect = document.createElement("link");
    preconnect.rel = "preconnect";
    preconnect.href = origin;
    if (origin.includes("gstatic")) preconnect.crossOrigin = "anonymous";
    preconnect.dataset.optionalFontPreconnect = "true";
    document.head.append(preconnect);
  }

  const fontLink = document.createElement("link");
  fontLink.id = "google-fonts";
  fontLink.rel = "stylesheet";
  fontLink.href =
    "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap";
  document.head.append(fontLink);
}

export function DataSaverProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(getInitialPreference);

  useEffect(() => {
    try {
      window.localStorage.setItem(preferenceKey, enabled ? "on" : "off");
    } catch (error) {
      console.warn("Could not save the data-saver preference.", error);
    }

    updateFontLoading(enabled);
  }, [enabled]);

  const value = useMemo(() => ({ enabled, setEnabled }), [enabled]);
  return (
    <DataSaverContext.Provider value={value}>
      {children}
    </DataSaverContext.Provider>
  );
}

export function useDataSaver() {
  const context = useContext(DataSaverContext);
  if (!context) {
    throw new Error("useDataSaver must be used within a DataSaverProvider.");
  }
  return context;
}
