import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";

const Ctx = createContext<(msg: string) => void>(() => {});
export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState("");
  const [show, setShow] = useState(false);
  const t = useRef<number | undefined>(undefined);
  const toast = useCallback((m: string) => {
    setMsg(m); setShow(true);
    window.clearTimeout(t.current);
    t.current = window.setTimeout(() => setShow(false), 2600);
  }, []);
  return (
    <Ctx.Provider value={toast}>
      {children}
      <div className={"toast" + (show ? " show" : "")} role="status" aria-live="polite">{msg}</div>
    </Ctx.Provider>
  );
}
