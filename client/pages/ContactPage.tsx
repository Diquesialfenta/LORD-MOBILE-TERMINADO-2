import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Shield, Crown, Zap, MessageCircle, CheckCircle } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { sanitizeText } from "@/lib/utils";

export default function ContactPage() {
  const { locale } = useI18n();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const waText = encodeURIComponent(
    sanitizeText(`${locale === "es" ? "Hola" : locale === "pt" ? "Olá" : "Hello"} ESSENCIAL! ${
      locale === "es"
        ? "Quiero más información sobre sus servicios."
        : locale === "pt"
        ? "Quero mais informações sobre os seus serviços."
        : "I would like more information about your services."
    }`)
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 space-y-3">
          <Badge className="bg-gold text-black">ESSENCIAL</Badge>
          <h1 className="text-4xl font-cinzel font-bold heading-brand">Contáctanos</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            En ESSENCIAL nos dedicamos a conectar compradores y vendedores de cuentas de Lords Mobile de forma segura: verificación, intermediación y asesoría personalizada en ES / PT / EN.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* About / What we do */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Crown className="h-5 w-5 text-gold" /> ¿A qué nos dedicamos?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start gap-3"><Shield className="h-4 w-4 text-green-500 mt-1" /><p>Intermediación segura con verificación de identidad y revisión de cuentas.</p></div>
                <div className="flex items-start gap-3"><Zap className="h-4 w-4 text-gem mt-1" /><p>Publicación y promoción de cuentas destacadas para vender más rápido.</p></div>
                <div className="flex items-start gap-3"><CheckCircle className="h-4 w-4 text-royal mt-1" /><p>Asesoría para compradores: evaluación de valor, migración y construcción.</p></div>
              </CardContent>
            </Card>

            {/* Contact form */}
            <Card>
              <CardHeader>
                <CardTitle>Escríbenos</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={onSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Nombre</Label>
                      <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="message">Mensaje</Label>
                    <Textarea id="message" rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
                  </div>
                  <div className="flex gap-3">
                    <Button type="submit" disabled={status === "sending"}>
                      {status === "sending" ? "Enviando..." : status === "sent" ? "Enviado" : "Enviar"}
                    </Button>
                    {status === "error" && <span className="text-destructive">Ocurrió un error. Inténtalo nuevamente.</span>}
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Quick contacts - creative CTAs */}
          <div className="space-y-6">
            <div className="relative rounded-xl bg-gradient-to-br from-royal-dark via-royal to-gem p-[2px]">
              <Card className="rounded-[10px] overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><MessageCircle className="h-5 w-5 text-gold" /> Mensajes Directos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* WhatsApp CTA */}
                    <a
                      href={`https://wa.me/?text=${waText}`}
                      target="_blank"
                      rel="noreferrer"
                      className="group block rounded-lg p-4 bg-gradient-to-r from-green-500 to-green-600 text-black hover:brightness-110 transition-all shadow hover:shadow-lg"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="rounded-md bg-black/10 p-2">
                            <MessageCircle className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="font-semibold">WhatsApp</div>
                            <div className="text-xs opacity-80">Respuesta rápida • ES / PT / EN</div>
                          </div>
                        </div>
                        <span className="text-sm font-medium hidden sm:block">Abrir chat</span>
                      </div>
                    </a>

                    {/* Quick templates */}
                    <div className="pt-2">
                      <div className="text-xs text-muted-foreground mb-2">Plantillas rápidas</div>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Quiero vender mi cuenta",
                          "Busco cuenta Emperador",
                          "Necesito intermediario verificado",
                          "Consulta general",
                        ].map((txt) => (
                          <button
                            key={txt}
                            type="button"
                            onClick={async () => {
                              const base = `${txt} - `;
                              const composed = base + (decodeURIComponent(waText));
                              const finalText = encodeURIComponent(sanitizeText(composed));
                              const link = `https://wa.me/?text=${finalText}`;
                              try {
                                await navigator.clipboard.writeText(link);
                                // optional toast via browser alert fallback
                                // toast not imported to keep this page lightweight
                                alert("Enlace copiado. Pégalo o úsalo ahora.");
                              } catch {
                                // ignore
                              }
                              window.open(link, "_blank");
                            }}
                            className="text-xs px-3 py-1 rounded-full border border-border hover:bg-accent hover:text-accent-foreground transition-colors"
                          >
                            {txt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Horario</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Lunes a Sábado, 10:00–20:00 (GMT-3). Soporte en Español, Portugués e Inglés.
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
