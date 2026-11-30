import { useEffect, useMemo, useState } from "react";
import { LangContext } from "./context";
import { content } from "./content";

const KEY = "yohanko-lang";

function initialLang() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "id" || saved === "en") return saved;
  } catch {
    /* penyimpanan tidak tersedia, pakai bawaan */
  }
  return "id";
}

export default function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === "id"
        ? "PT Yohanko Inti Teknika | Fabrikasi, Piping, dan Konstruksi Industri"
        : "PT Yohanko Inti Teknika | Industrial Fabrication, Piping, and Construction";
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      t: content[lang],
      setLang: (l) => {
        setLangState(l);
        try {
          localStorage.setItem(KEY, l);
        } catch {
          /* abaikan */
        }
      },
    }),
    [lang]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}
