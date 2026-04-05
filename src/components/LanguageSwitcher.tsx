"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "karvio-lang";
type Lang = "de" | "ti";

function stripTiPrefix(pathname: string) {
  if (pathname === "/ti") return "/";
  if (pathname.startsWith("/ti/")) return pathname.slice(3);
  return pathname;
}

function addTiPrefix(pathname: string) {
  if (pathname === "/") return "/ti";
  if (pathname.startsWith("/ti/")) return pathname;
  if (pathname === "/ti") return "/ti";
  return `/ti${pathname.startsWith("/") ? "" : "/"}${pathname}`;
}

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  // Important for hydration: derive initial state ONLY from pathname so the
  // server-rendered markup matches the first client render.
  const initialLang = useMemo<Lang>(() => {
    return pathname?.startsWith("/ti") ? "ti" : "de";
  }, [pathname]);

  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
    if (stored === "ti" || stored === "de") {
      setLang(stored);
    } else {
      setLang(pathname?.startsWith("/ti") ? "ti" : "de");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const setLangAndNavigate = (nextLang: Lang) => {
    setLang(nextLang);
    window.localStorage.setItem(STORAGE_KEY, nextLang);

    const targetPath =
      nextLang === "ti" ? addTiPrefix(pathname) : stripTiPrefix(pathname);
    router.push(targetPath);
  };

  return (
    <div className="ml-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 p-1.5 shadow-sm">
      <button
        type="button"
        className={`rounded-lg px-3 py-1 text-sm font-semibold transition ${
          lang === "de"
            ? "bg-sky-600 text-white"
            : "bg-white text-slate-700 hover:bg-slate-100"
        }`}
        onClick={() => setLangAndNavigate("de")}
      >
        DE
      </button>
      <button
        type="button"
        className={`rounded-lg px-3 py-1 text-sm font-semibold transition ${
          lang === "ti"
            ? "bg-sky-600 text-white"
            : "bg-white text-slate-700 hover:bg-slate-100"
        }`}
        onClick={() => setLangAndNavigate("ti")}
      >
        ትግርኛ
      </button>
    </div>
  );
}

