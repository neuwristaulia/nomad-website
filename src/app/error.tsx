"use client";

import { useEffect } from "react";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-background text-white flex items-center justify-center px-4 py-24">
      <div className="max-w-xl rounded-[32px] border border-border/70 bg-surface p-10 text-center shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
        <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">Terjadi Kesalahan</p>
        <h1 className="text-3xl font-bold mb-4">Maaf, halaman tidak dapat dimuat.</h1>
        <p className="text-white/70 leading-relaxed mb-8">Silakan coba lagi atau kembali ke halaman utama.</p>
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
        >
          Muat ulang
        </button>
      </div>
    </div>
  );
}
