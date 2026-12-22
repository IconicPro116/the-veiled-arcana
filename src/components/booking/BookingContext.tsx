"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

interface BookingCtx {
  isOpen: boolean;
  /** readingId optionally pre-selects a reading in step 1 */
  open: (readingId?: string) => void;
  close: () => void;
  initialReadingId?: string;
}

const Ctx = createContext<BookingCtx | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialReadingId, setInitialReadingId] = useState<string | undefined>(undefined);

  const open = useCallback((readingId?: string) => {
    setInitialReadingId(readingId);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ isOpen, open, close, initialReadingId }), [isOpen, open, close, initialReadingId]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBooking(): BookingCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
