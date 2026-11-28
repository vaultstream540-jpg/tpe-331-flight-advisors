import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowLeft, X } from "lucide-react";
import emblem from "@/assets/qa-emblem.png";
import { Button } from "@/components/ui/button";
import { QaPopup } from "./QaPopup";

export function AskLauncher() {
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!open) return;
    const viewport = window.visualViewport;
    const update = () => {
      document.documentElement.style.setProperty("--qa-viewport-height", `${viewport?.height ?? window.innerHeight}px`);
      document.documentElement.style.setProperty("--qa-viewport-top", `${viewport?.offsetTop ?? 0}px`);
    };
    update();
    viewport?.addEventListener("resize", update);
    viewport?.addEventListener("scroll", update);
    return () => {
      viewport?.removeEventListener("resize", update);
      viewport?.removeEventListener("scroll", update);
      document.documentElement.style.removeProperty("--qa-viewport-height");
      document.documentElement.style.removeProperty("--qa-viewport-top");
    };
  }, [open]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen} modal={mobile}>
      <DialogPrimitive.Trigger asChild>
        <Button ref={triggerRef} variant="ghost" aria-label="Ask a question about our TPE 331 services" title="Ask a question"
          className="ask-launcher fixed z-40 h-12 w-12 gap-2 rounded-full border border-gold bg-navy-deep p-0 font-semibold text-navy-foreground shadow-elegant hover:bg-navy-deep hover:text-gold motion-reduce:transition-none md:w-auto md:pl-2 md:pr-4">
          <img src={emblem} alt="" width={32} height={32} className="h-8 w-8 shrink-0" />
          <span className="hidden md:inline">Ask a question</span>
        </Button>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        {mobile && <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-navy/60" />}
        <DialogPrimitive.Content className="qa-popup fixed z-50 flex flex-col overflow-hidden border border-gold bg-background shadow-elegant focus:outline-none"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            triggerRef.current?.focus({ preventScroll: true });
          }}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            document.getElementById("qa-close")?.focus();
          }}>
          <header className="shrink-0 border-b border-gold/40 bg-navy px-4 py-3 text-navy-foreground">
            <div className="flex items-center justify-between gap-2">
              <DialogPrimitive.Close asChild>
                <Button id="qa-close" variant="ghost" className="qa-header-focus h-11 gap-2 px-2 text-navy-foreground hover:bg-navy-foreground/10 hover:text-gold md:order-last md:w-11" aria-label={mobile ? "Back to site" : "Close chat"} title={mobile ? "Back to site" : "Close chat"}>
                  <ArrowLeft className="md:hidden" /><span className="text-xs md:hidden">Back to site</span><X className="hidden md:block" />
                </Button>
              </DialogPrimitive.Close>
              <div className="flex min-w-0 items-center gap-2">
                <img src={emblem} alt="" width={32} height={32} className="h-8 w-8 shrink-0" />
                <DialogPrimitive.Title className="font-display text-xl font-semibold text-gold">TPE 331 Q&amp;A</DialogPrimitive.Title>
              </div>
            </div>
            <DialogPrimitive.Description className="sr-only">Ask about our services. Close to return to the website without losing your conversation.</DialogPrimitive.Description>
          </header>
          <QaPopup />
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
