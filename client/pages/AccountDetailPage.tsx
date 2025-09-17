import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DollarSign, Shield, Heart, ArrowLeft, Crown, Zap, MapPin, Star } from "lucide-react";
import { getAccountById } from "@/data/accounts";
import { useI18n } from "@/i18n/I18nProvider";
import { sanitizeText } from "@/lib/utils";

export default function AccountDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, locale } = useI18n();
  const account = useMemo(() => (id ? getAccountById(id) : undefined), [id]);

  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    if (!id) return;
    const count = Number(localStorage.getItem(`likes:${id}`) || 0);
    const wasLiked = localStorage.getItem(`liked:${id}`) === "1";
    setLikes(count);
    setLiked(wasLiked);
  }, [id]);

  const toggleLike = () => {
    if (!id) return;
    const nextLiked = !liked;
    const nextCount = nextLiked ? likes + 1 : Math.max(0, likes - 1);
    setLiked(nextLiked);
    setLikes(nextCount);
    localStorage.setItem(`liked:${id}`, nextLiked ? "1" : "0");
    localStorage.setItem(`likes:${id}`, String(nextCount));
  };

  if (!account) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t("detail.back")}
        </Button>
        <Card className="p-12 text-center">
          <div>Account not found.</div>
        </Card>
      </div>
    );
  }

  const greet = locale === "es" ? "Hola" : locale === "pt" ? "Olá" : "Hello";
  const interest = locale === "es" ? "me interesa la cuenta" : locale === "pt" ? "tenho interesse na conta" : "I'm interested in the account";
  const waText = encodeURIComponent(sanitizeText(`${greet}, ${interest} "${account.title}" (ID ${account.id}).`));
  const waUrl = `https://wa.me/?text=${waText}`;

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        {t("detail.back")}
      </Button>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Media */}
        <div className="lg:col-span-2">
          <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-royal-dark via-royal to-gem p-[2px]">
            <div className="relative rounded-[10px] overflow-hidden">
              <img src={account.images[0] || "/placeholder.svg"} alt={account.title} className="w-full aspect-video object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute top-3 left-3 flex gap-2">
                {account.isFeatured && (
                  <Badge className="bg-gold text-black">
                    <Crown className="mr-1 h-3 w-3" /> {t("common.featured")}
                  </Badge>
                )}
                {account.isVerified && (
                  <Badge variant="secondary" className="bg-green-600 text-white">
                    <Shield className="mr-1 h-3 w-3" /> {t("common.verified")}
                  </Badge>
                )}
              </div>

              <div className="absolute bottom-3 left-3 flex gap-2">
                <Badge className="bg-background/90">{account.category}</Badge>
                <Badge variant="outline" className="backdrop-blur">K{account.realm}</Badge>
              </div>

              <div className="absolute top-3 right-3">
                <div className="px-3 py-1 rounded-md bg-gold text-black font-extrabold text-lg shadow">${account.price} {account.priceType}</div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h1 className="text-3xl font-cinzel font-extrabold heading-brand mb-2 text-shadow">{account.title}</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center gap-2 p-3 rounded-lg bg-card/60">
                <Zap className="h-4 w-4 text-gold" />
                <div>
                  <div className="text-xs text-muted-foreground">{t("common.power")}</div>
                  <div className="font-semibold">{account.power}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-card/60">
                <MapPin className="h-4 w-4 text-royal" />
                <div>
                  <div className="text-xs text-muted-foreground">{t("common.realm")}</div>
                  <div className="font-semibold">K{account.realm}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-card/60">
                <Star className="h-4 w-4 text-gem" />
                <div>
                  <div className="text-xs text-muted-foreground">{t("common.intermediary")}</div>
                  <div className="font-semibold">{account.intermediary || "-"}</div>
                </div>
              </div>
            </div>

            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-2">{t("detail.description")}</h2>
                <p className="text-muted-foreground">
                  {account.description || (locale === "es" ? "Cuenta de ejemplo para demostración." : locale === "pt" ? "Conta de exemplo para demonstração." : "Example account for demo.")}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="space-y-4">
          <Card className="bg-card/70">
            <CardContent className="p-4 space-y-4">
              <div className="text-4xl font-extrabold flex items-center">
                <DollarSign className="h-6 w-6 mr-1" />
                {account.price} <span className="text-xl ml-1">{account.priceType}</span>
              </div>
              <div className="text-xs text-muted-foreground">{t("common.usd")}</div>
              <Button className="w-full bg-gradient-gold text-black hover:brightness-110" asChild>
                <a href={waUrl} target="_blank" rel="noreferrer">
                  {t("detail.contactIntermediary")}
                </a>
              </Button>
              <Button variant={liked ? "default" : "outline"} className="w-full" onClick={toggleLike}>
                <Heart className="mr-2 h-4 w-4" />
                {t("detail.likeThisAccount")}
                <span className="ml-1">({likes})</span>
              </Button>
              {account.intermediary && (
                <div className="flex items-center gap-3 p-3 rounded-md bg-background/40 border">
                  <div className="w-10 h-10 rounded-full bg-secondary" />
                  <div>
                    <div className="text-xs text-muted-foreground">{t("detail.soldBy")}</div>
                    <div className="font-medium">{account.intermediary}</div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="h-4 w-4 text-yellow-500" />
                <div className="font-semibold">{t("detail.safetyTips")}</div>
              </div>
              <ul className="list-disc ml-6 space-y-2 text-sm text-muted-foreground">
                {(t("detail.tips").split("\n")).map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
