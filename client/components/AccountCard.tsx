import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Crown, Zap, MapPin, DollarSign, Heart, Shield, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/I18nProvider";
import { Link } from "react-router-dom";

interface AccountCardProps {
  id: string;
  title: string;
  category: string;
  power: string;
  realm: string;
  price: string;
  priceType: "USD" | "MM";
  images: string[];
  isVerified?: boolean;
  isFeatured?: boolean;
  intermediary?: string;
  className?: string;
}

export default function AccountCard({
  id,
  title,
  category,
  power,
  realm,
  price,
  priceType,
  images,
  isVerified = false,
  isFeatured = false,
  intermediary,
  className
}: AccountCardProps) {
  const { t } = useI18n();

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "emperor":
        return "bg-gradient-to-r from-yellow-500 to-yellow-600 text-black";
      case "full champion":
        return "bg-gradient-to-r from-purple-500 to-purple-600 text-white";
      case "semi champion":
        return "bg-gradient-to-r from-blue-500 to-blue-600 text-white";
      case "low might":
        return "bg-gradient-to-r from-green-500 to-green-600 text-white";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className={cn(
      "group overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",
      isFeatured && "ring-2 ring-gold border-gold",
      className
    )}>
      {/* Image */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={images[0] || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          {isFeatured && (
            <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-gold text-gold-foreground shadow-sm">
              <Crown className="h-3 w-3" />
              <span className="leading-none">{t("common.featured")}</span>
            </div>
          )}
          {isVerified && (
            <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-600 text-white shadow-sm">
              <Shield className="h-3 w-3" />
              <span className="leading-none">{t("common.verified")}</span>
            </div>
          )}
        </div>

        {/* Price */}
        <div className="absolute top-3 right-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold bg-[#0C3F74] text-white shadow">
            <DollarSign className="h-4 w-4" />
            <span className="leading-none">{price} {priceType}</span>
          </div>
        </div>

        {/* Category */}
        <div className="absolute bottom-3 left-3">
          <div className={cn("inline-flex items-center px-2 py-1 rounded-full text-xs font-medium shadow-sm", getCategoryColor(category))}>
            <span className="leading-none">{category}</span>
          </div>
        </div>
      </div>

      <CardHeader className="pb-3">
        <h3 className="font-semibold text-lg leading-tight line-clamp-2 group-hover:text-gold transition-colors">
          {title}
        </h3>
      </CardHeader>

      <CardContent className="py-0">
        <div className="space-y-3">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <Zap className="h-4 w-4 text-gold" />
              <div>
                <div className="text-muted-foreground">{t("common.power")}</div>
                <div className="font-medium">{power}</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-royal" />
              <div>
                <div className="text-muted-foreground">{t("common.realm")}</div>
                <div className="font-medium">K{realm}</div>
              </div>
            </div>
          </div>

          {/* Intermediary */}
          {intermediary && (
            <div className="text-sm">
              <div className="text-muted-foreground">{t("common.intermediary")}</div>
              <div className="font-medium text-royal">{intermediary}</div>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-4 flex gap-2">
        <Button variant="outline" size="sm" className="flex-1">
          <Heart className="mr-2 h-4 w-4" />
          {t("common.like")}
        </Button>
        <Button asChild size="sm" className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black">
          <Link to={`/accounts/${id}`}>
            <Eye className="mr-2 h-4 w-4" />
            {t("common.view")}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
