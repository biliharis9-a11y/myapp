"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";

const FONT_SIZES = [
  { label: "小", value: "text-base", size: "1rem" },
  { label: "中", value: "text-lg", size: "1.125rem" },
  { label: "大", value: "text-xl", size: "1.25rem" },
  { label: "特大", value: "text-2xl", size: "1.5rem" },
];

const STORAGE_KEY = "chair-site-font-size";

interface FontSizeContextType {
  sizeIndex: number;
  increase: () => void;
  decrease: () => void;
  label: string;
}

const FontSizeContext = createContext<FontSizeContextType>({
  sizeIndex: 1,
  increase: () => {},
  decrease: () => {},
  label: "中",
});

export function useFontSize() {
  return useContext(FontSizeContext);
}

export function FontSizeProvider({ children }: { children: React.ReactNode }) {
  const [sizeIndex, setSizeIndex] = useState(1);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      const parsed = Number(saved);
      if (!isNaN(parsed) && parsed >= 0 && parsed < FONT_SIZES.length) {
        setSizeIndex(parsed);
      }
    }
  }, []);

  useEffect(() => {
    document.documentElement.style.fontSize = FONT_SIZES[sizeIndex].size;
    localStorage.setItem(STORAGE_KEY, String(sizeIndex));
  }, [sizeIndex]);

  const increase = useCallback(
    () => setSizeIndex((i) => Math.min(i + 1, FONT_SIZES.length - 1)),
    []
  );
  const decrease = useCallback(
    () => setSizeIndex((i) => Math.max(i - 1, 0)),
    []
  );

  return (
    <FontSizeContext.Provider
      value={{ sizeIndex, increase, decrease, label: FONT_SIZES[sizeIndex].label }}
    >
      {children}
    </FontSizeContext.Provider>
  );
}

export function FontSizeControl() {
  const { sizeIndex, increase, decrease, label } = useFontSize();
  const isMax = sizeIndex === FONT_SIZES.length - 1;
  const isMin = sizeIndex === 0;

  return (
    <div className="flex items-center gap-2" role="group" aria-label="文字サイズの変更">
      <span className="text-sm text-gray-600 hidden sm:inline">文字サイズ：</span>
      <button
        onClick={decrease}
        disabled={isMin}
        aria-label="文字を小さくする"
        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold text-lg"
      >
        A-
      </button>
      <span
        aria-live="polite"
        aria-label={`現在の文字サイズ：${label}`}
        className="text-sm w-5 text-center text-gray-700"
      >
        {label}
      </span>
      <button
        onClick={increase}
        disabled={isMax}
        aria-label="文字を大きくする"
        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold text-lg"
      >
        A+
      </button>
    </div>
  );
}
