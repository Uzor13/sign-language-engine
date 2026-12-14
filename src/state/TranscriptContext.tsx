import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface TranscriptState {
  text: string;
  setText: (text: string) => void;
  clear: () => void;
}

const TranscriptContext = createContext<TranscriptState | null>(null);

/**
 * The one piece of cross-route state: the English text being translated.
 * It lives here so the text survives moving between pages — you cannot
 * prop-drill through an <Outlet/>, and everything else is either local to a
 * page or derived from this text by a pure function.
 */
export function TranscriptProvider({ children }: { children: ReactNode }) {
  const [text, setTextRaw] = useState('');

  const setText = useCallback((next: string) => setTextRaw(next), []);
  const clear = useCallback(() => setTextRaw(''), []);

  const value = useMemo<TranscriptState>(() => ({ text, setText, clear }), [text, setText, clear]);

  return <TranscriptContext.Provider value={value}>{children}</TranscriptContext.Provider>;
}

export function useTranscript(): TranscriptState {
  const ctx = useContext(TranscriptContext);
  if (!ctx) throw new Error('useTranscript must be used inside a <TranscriptProvider>');
  return ctx;
}
