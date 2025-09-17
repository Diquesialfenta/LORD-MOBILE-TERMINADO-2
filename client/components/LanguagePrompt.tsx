import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nProvider";

export default function LanguagePrompt() {
  const { locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem("seenLanguagePrompt");
    if (!seen) setOpen(true);
  }, []);

  const choose = (l: "en" | "es" | "pt") => {
    setLocale(l);
    localStorage.setItem("seenLanguagePrompt", "1");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Choose your language / Elige tu idioma</DialogTitle>
        </DialogHeader>
        <div className="flex gap-3 justify-end">
          <Button onClick={() => choose("es")}>Español</Button>
          <Button onClick={() => choose("pt")}>Português</Button>
          <Button variant="outline" onClick={() => choose("en")}>English</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
