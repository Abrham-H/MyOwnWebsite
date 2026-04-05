"use client";

import { useEffect } from "react";

export default function SetLangDirTi() {
  useEffect(() => {
    document.documentElement.lang = "ti";
    document.documentElement.dir = "ltr";
  }, []);

  return null;
}

