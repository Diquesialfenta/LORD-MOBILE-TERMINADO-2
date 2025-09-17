import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Crown,
  Clock,
  TrendingUp,
  CheckCircle,
  Users,
  Shield,
  Zap,
  Star,
  DollarSign,
  Calculator,
  MessageCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import AccountSection from "@/components/AccountSection";
import { useI18n } from "@/i18n/I18nProvider";
import { allAccounts } from "@/data/accounts";





const stats = [
  {
    icon: Users,
    label: "Active Traders",
    value: "12,500+",
    description: "Verified buyers and sellers"
  },
  {
    icon: Shield,
    label: "Safe Transactions",
    value: "98.7%",
    description: "Success rate with intermediaries"
  },
  {
    icon: DollarSign,
    label: "Total Traded",
    value: "$2.8M+",
    description: "In account values"
  },
  {
    icon: CheckCircle,
    label: "Accounts Sold",
    value: "8,400+",
    description: "Successfully completed trades"
  }
];

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");
  const { t } = useI18n();

  // Derive sections from shared dataset
  const featuredAccounts = allAccounts.filter((a) => a.isFeatured).slice(0, 4);
  const latestAccounts = [...allAccounts]
    .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
    .slice(0, 4);
  const popularAccounts = [...allAccounts]
    .sort((a, b) => b.powerValue - a.powerValue)
    .slice(0, 4);
  const recentlySold = allAccounts.filter((a) => a.isSold).slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-background via-card to-background">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div
          className="absolute inset-0 bg-cover bg-center md:bg-right-top bg-no-repeat"
          style={{ backgroundImage: "url('https://cdn1.epicgames.com/spt-assets/6aec849dd95841b594eefeff33ef096c/lords-mobile-9t3d7.png')" }}
        />
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <Badge className="bg-gold text-gold-foreground text-sm px-4 py-2">
                {t("home.marketplaceBadge")}
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-cinzel drop-shadow-lg">
                <span className="bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">
                  {t("home.heroTitle")}
                </span>
              </h1>
              <p className="text-xl text-white/90 max-w-2xl mx-auto drop-shadow-sm">
                {t("home.heroSubtitle")}
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Search by power, realm, category..."
                    className="pl-10 h-12 text-lg"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Link to={`/accounts${searchQuery ? `?search=${encodeURIComponent(searchQuery)}` : ''}`}>
                  <Button size="lg" className="h-12 bg-gradient-gold text-[#0C3F74]">
                    {t("common.searchAccounts")}
                  </Button>
                </Link>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/calculators/gems">
                <Button variant="outline" size="lg" className="group">
                  <Calculator className="mr-2 h-5 w-5 group-hover:text-gold transition-colors" />
                  {t("home.gemsCalculator")}
                </Button>
              </Link>
              <Link to="/calculators/troops">
                <Button variant="outline" size="lg" className="group">
                  <Zap className="mr-2 h-5 w-5 group-hover:text-gold transition-colors" />
                  {t("home.troopsCalculator")}
                </Button>
              </Link>
              <Link to="/publish">
                <Button variant="outline" size="lg" className="group">
                  <MessageCircle className="mr-2 h-5 w-5 group-hover:text-gold transition-colors" />
                  {t("home.sellYourAccount")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center space-y-2">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-royal rounded-lg mb-3">
                    <Icon className="h-6 w-6 text-gold" />
                  </div>
                  <div className="text-2xl font-bold text-gold">{stat.value}</div>
                  <div className="font-medium">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.description}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h2 className="text-2xl font-semibold">Explorar Cuentas</h2>
            <p className="text-muted-foreground">Ver todas las cuentas y aplicar filtros avanzados en la página de cuentas.</p>
            <div>
              <Link to="/accounts">
                <Button size="lg" className="bg-gradient-gold text-[#0C3F74]">Ver Todas las Cuentas</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Safety Section */}
      <section className="py-16 bg-gradient-royal">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold font-cinzel text-white">
                Trade with Confidence
              </h2>
              <p className="text-royal-foreground/80 text-lg">
                Our verified intermediaries and secure processes ensure safe transactions for all parties.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-background/10 border-royal-foreground/20">
                <CardHeader className="text-center">
                  <Shield className="h-12 w-12 text-gold mx-auto mb-4" />
                  <CardTitle className="text-royal-foreground">Verified Intermediaries</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-royal-foreground/80">
                    All intermediaries are vetted and verified to ensure secure transactions and buyer protection.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-background/10 border-royal-foreground/20">
                <CardHeader className="text-center">
                  <MessageCircle className="h-12 w-12 text-gold mx-auto mb-4" />
                  <CardTitle className="text-royal-foreground">24/7 Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-royal-foreground/80">
                    Our support team is available around the clock to help with any questions or issues.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-background/10 border-royal-foreground/20">
                <CardHeader className="text-center">
                  <Star className="h-12 w-12 text-gold mx-auto mb-4" />
                  <CardTitle className="text-royal-foreground">Quality Guarantee</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-royal-foreground/80">
                    All accounts are verified for accuracy and quality before being listed on our platform.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
