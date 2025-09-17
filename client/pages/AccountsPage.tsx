import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { 
  Search, 
  Filter, 
  SortAsc, 
  SortDesc, 
  Grid3X3, 
  List,
  X,
  Crown,
  Zap,
  MapPin,
  Users
} from "lucide-react";
import AccountCard from "@/components/AccountCard";

import { allAccounts } from "@/data/accounts";

const categories = [
  "Emperor",
  "Full Champion",
  "Semi Champion",
  "Low Might",
  "Full Mythic",
  "Semi RL",
  "Rally",
  "Trap",
  "Filler T5",
  "Filler T4",
  "Hyper Guild"
];
const intermediaries = [
  "Emperor",
  "Full Champion",
  "Semi Champion",
  "Low Might",
  "Full Mythic",
  "Semi RL",
  "Rally",
  "Trap",
  "Filler T5",
  "Filler T4",
  "Hyper Guild"
];
const sortOptions = [
  { value: "dateDesc", label: "Recientes (más nuevos)" },
  { value: "dateAsc", label: "Antiguo (más viejo)" },
  { value: "priceDesc", label: "Precio: Mayor a Menor" },
  { value: "priceAsc", label: "Precio: Menor a Mayor" },
  { value: "powerDesc", label: "Poder: Mayor a Menor" },
  { value: "powerAsc", label: "Poder: Menor a Mayor" },
];

function mapSortParam(param: string | null): string {
  switch (param) {
    case "latest":
      return "dateDesc";
    case "oldest":
      return "dateAsc";
    case "popular":
      return "powerDesc";
    case "priceAsc":
      return "priceAsc";
    case "priceDesc":
      return "priceDesc";
    case "powerAsc":
      return "powerAsc";
    case "powerDesc":
      return "powerDesc";
    default:
      return "dateDesc";
  }
}

export default function AccountsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // State for filters
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedIntermediaries, setSelectedIntermediaries] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [powerRange, setPowerRange] = useState([0, 100000]);
  const [realmFilter, setRealmFilter] = useState("");
  const [dateFilter, setDateFilter] = useState<string>("any");
  const [sortBy, setSortBy] = useState(mapSortParam(searchParams.get("sort")));
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(searchParams.get("filter") === "featured");
  const [showSoldOnly, setShowSoldOnly] = useState(searchParams.get("filter") === "sold");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter and sort accounts
  const filteredAccounts = useMemo(() => {
    let filtered = allAccounts.filter(account => {
      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!account.title.toLowerCase().includes(query) &&
            !account.category.toLowerCase().includes(query) &&
            !account.power.toLowerCase().includes(query) &&
            !account.realm.includes(query)) {
          return false;
        }
      }

      // Category filter
      if (selectedCategories.length > 0 && !selectedCategories.includes(account.category)) {
        return false;
      }

      // Intermediary filter
      if (selectedIntermediaries.length > 0 && !selectedIntermediaries.includes(account.intermediary)) {
        return false;
      }

      // Price range (USD) - clamp to 0..100000
      const priceMin = Math.max(0, priceRange[0]);
      const priceMax = Math.min(100000, priceRange[1]);
      if (account.priceValue < priceMin || account.priceValue > priceMax) {
        return false;
      }

      // Power range (millions) - clamp to 0..100000
      const powerMin = Math.max(0, powerRange[0]);
      const powerMax = Math.min(100000, powerRange[1]);
      if (account.powerValue < powerMin || account.powerValue > powerMax) {
        return false;
      }

      // Date filter: any | 7 | 15 | 30
      if (dateFilter !== "any") {
        const days = Number(dateFilter);
        if (!Number.isNaN(days) && days > 0) {
          const cutoff = new Date();
          cutoff.setDate(cutoff.getDate() - days);
          const added = new Date(account.dateAdded);
          if (added < cutoff) return false;
        }
      }

      // Realm filter
      if (realmFilter && !account.realm.includes(realmFilter)) {
        return false;
      }

      // Verified only
      if (showVerifiedOnly && !account.isVerified) {
        return false;
      }

      // Featured only
      if (showFeaturedOnly && !account.isFeatured) {
        return false;
      }

      // Sold only
      if (showSoldOnly && !account.isSold) {
        return false;
      }

      return true;
    });

    // Sort accounts
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "dateAsc":
          return new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime();
        case "dateDesc":
          return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
        case "priceAsc":
          return a.priceValue - b.priceValue;
        case "priceDesc":
          return b.priceValue - a.priceValue;
        case "powerAsc":
          return a.powerValue - b.powerValue;
        case "powerDesc":
          return b.powerValue - a.powerValue;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, selectedCategories, selectedIntermediaries, priceRange, powerRange, realmFilter, sortBy, showVerifiedOnly, showFeaturedOnly]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedIntermediaries([]);
    setPriceRange([0, 100000]);
    setPowerRange([0, 100000]);
    setRealmFilter("");
    setDateFilter("any");
    setShowVerifiedOnly(false);
    setShowFeaturedOnly(false);
    setShowSoldOnly(false);
    setSearchParams({});
  };

  const activeFiltersCount = [
    searchQuery,
    selectedCategories.length > 0,
    selectedIntermediaries.length > 0,
    priceRange[0] > 0 || priceRange[1] < 100000,
    powerRange[0] > 0 || powerRange[1] < 100000,
    realmFilter,
    dateFilter !== "any",
    showVerifiedOnly,
    showFeaturedOnly,
    showSoldOnly
  ].filter(Boolean).length;

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <Label htmlFor="search">Search Accounts</Label>
        <div className="relative mt-2">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="search"
            placeholder="Search by title, category, power..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Quick Filters */}
      <div className="space-y-3">
        <Label>Quick Filters</Label>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="verified"
              checked={showVerifiedOnly}
              onCheckedChange={(checked) => setShowVerifiedOnly(!!checked)}
            />
            <Label htmlFor="verified" className="text-sm">Verified Only</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="featured"
              checked={showFeaturedOnly}
              onCheckedChange={(checked) => setShowFeaturedOnly(!!checked)}
            />
            <Label htmlFor="featured" className="text-sm">Featured Only</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="sold"
              checked={showSoldOnly}
              onCheckedChange={(checked) => setShowSoldOnly(!!checked)}
            />
            <Label htmlFor="sold" className="text-sm">Sold Only</Label>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-3">
        <Label>Categories</Label>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={category}
                checked={selectedCategories.includes(category)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedCategories([...selectedCategories, category]);
                  } else {
                    setSelectedCategories(selectedCategories.filter(c => c !== category));
                  }
                }}
              />
              <Label htmlFor={category} className="text-sm">{category}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <Label>Rango de Precio (USD)</Label>
        <div className="px-2">
          <div className="flex gap-2">
            <Input type="number" value={priceRange[0]} onChange={(e) => setPriceRange([Math.max(0, Number(e.target.value) || 0), priceRange[1]])} className="w-24" />
            <div className="flex-1 px-2">
              <Slider
                value={priceRange}
                onValueChange={(val) => setPriceRange([Math.max(0,val[0]), Math.min(100000,val[1])])}
                max={100000}
                min={0}
                step={50}
                className="mt-2"
              />
            </div>
            <Input type="number" value={priceRange[1]} onChange={(e) => setPriceRange([priceRange[0], Math.min(100000, Number(e.target.value) || 0)])} className="w-24" />
          </div>
          <div className="flex justify-between text-sm text-muted-foreground mt-2">
            <span>Min: ${priceRange[0]}</span>
            <span>Max: ${priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Fecha de publicación */}
      <div className="space-y-3">
        <Label>Fecha de publicación</Label>
        <Select value={dateFilter} onValueChange={setDateFilter}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Cualquier fecha</SelectItem>
            <SelectItem value="7">Últimos 7 días</SelectItem>
            <SelectItem value="15">Últimos 15 días</SelectItem>
            <SelectItem value="30">Últimos 30 días</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Power Range */}
      <div className="space-y-3">
        <Label>Rango de Poder (en Millones)</Label>
        <div className="px-2">
          <div className="flex gap-2">
            <Input type="number" value={powerRange[0]} onChange={(e) => setPowerRange([Math.max(0, Number(e.target.value) || 0), powerRange[1]])} className="w-24" />
            <div className="flex-1 px-2">
              <Slider
                value={powerRange}
                onValueChange={(val) => setPowerRange([Math.max(0,val[0]), Math.min(100000,val[1])])}
                max={100000}
                min={0}
                step={1}
                className="mt-2"
              />
            </div>
            <Input type="number" value={powerRange[1]} onChange={(e) => setPowerRange([powerRange[0], Math.min(100000, Number(e.target.value) || 0)])} className="w-24" />
          </div>
          <div className="flex justify-between text-sm text-muted-foreground mt-2">
            <span>Min: {powerRange[0]}M</span>
            <span>Max: {powerRange[1]}M</span>
          </div>
        </div>
      </div>

      {/* Realm Filter */}
      <div className="space-y-3">
        <Label htmlFor="realm">Estado del Reino</Label>
        <Select value={realmFilter} onValueChange={setRealmFilter}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Cualquiera" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Cualquiera</SelectItem>
            <SelectItem value="active">Activo</SelectItem>
            <SelectItem value="inactive">Inactivo</SelectItem>
            <SelectItem value="under_attack">Bajo Ataque</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Gestionado Por / Intermediaries */}
      <div className="space-y-3">
        <Label>Gestionado Por</Label>
        <Select value={selectedIntermediaries.join(",")} onValueChange={(v) => setSelectedIntermediaries(v ? v.split(",") : [])}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Cualquiera" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Cualquiera</SelectItem>
            {intermediaries.map((i) => (
              <SelectItem key={i} value={i}>{i}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-2">
        <Button onClick={() => {
          // Apply filters to url
          const params: Record<string,string> = {};
          if (searchQuery) params.search = searchQuery;
          if (selectedCategories.length) params.categories = selectedCategories.join(",");
          if (selectedIntermediaries.length) params.intermediaries = selectedIntermediaries.join(",");
          if (priceRange[0] !== 0) params.priceMin = String(priceRange[0]);
          if (priceRange[1] !== 5000) params.priceMax = String(priceRange[1]);
          if (powerRange[0] !== 0) params.powerMin = String(powerRange[0]);
          if (powerRange[1] !== 4000) params.powerMax = String(powerRange[1]);
          if (realmFilter) params.realm = realmFilter;
          if (sortBy) params.sort = sortBy;
          setSearchParams(params);
          setIsFilterOpen(false);
        }} className="flex-1">
          Aplicar Filtros
        </Button>
        <Button variant="outline" onClick={clearFilters} className="flex-1">
          Limpiar Filtros {activeFiltersCount > 0 && `(${activeFiltersCount})`}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-cinzel mb-2 heading-brand">All Accounts</h1>
        <p className="text-muted-foreground">
          Browse and filter Lords Mobile accounts by category, power, realm, and more.
        </p>
      </div>

      <div className="flex gap-6">
        {/* Desktop Filters Sidebar */}
        <div className="hidden lg:block w-80 shrink-0">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge variant="secondary">{activeFiltersCount}</Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="max-h-[calc(100vh-200px)] overflow-y-auto">
              <FilterContent />
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            {/* Mobile Filter Button */}
            <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden">
                  <Filter className="mr-2 h-4 w-4" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <Badge variant="secondary" className="ml-2">{activeFiltersCount}</Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <div className="mt-6">
                  <FilterContent />
                </div>
              </SheetContent>
            </Sheet>

            <div className="flex flex-1 gap-4">
              {/* Sort */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* View Mode */}
              <div className="flex gap-1">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6 flex items-center justify-between">
            <p className="text-muted-foreground">
              Showing {filteredAccounts.length} of {allAccounts.length} accounts
            </p>
            {activeFiltersCount > 0 && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear all filters
              </Button>
            )}
          </div>

          {/* Active Filters */}
          {activeFiltersCount > 0 && (
            <div className="mb-6 flex flex-wrap gap-2">
              {searchQuery && (
                <Badge variant="secondary" className="gap-2">
                  Search: {searchQuery}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSearchQuery("")} />
                </Badge>
              )}
              {selectedCategories.map((category) => (
                <Badge key={category} variant="secondary" className="gap-2">
                  {category}
                  <X 
                    className="h-3 w-3 cursor-pointer" 
                    onClick={() => setSelectedCategories(selectedCategories.filter(c => c !== category))}
                  />
                </Badge>
              ))}
              {showVerifiedOnly && (
                <Badge variant="secondary" className="gap-2">
                  Verified Only
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setShowVerifiedOnly(false)} />
                </Badge>
              )}
              {showFeaturedOnly && (
                <Badge variant="secondary" className="gap-2">
                  Featured Only
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setShowFeaturedOnly(false)} />
                </Badge>
              )}
              {showSoldOnly && (
                <Badge variant="secondary" className="gap-2">
                  Sold Only
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setShowSoldOnly(false)} />
                </Badge>
              )}
            </div>
          )}

          {/* Accounts Grid/List */}
          {filteredAccounts.length > 0 ? (
            <div className={viewMode === "grid" 
              ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" 
              : "space-y-4"
            }>
              {filteredAccounts.map((account) => (
                <AccountCard
                  key={account.id}
                  {...account}
                  className={viewMode === "list" ? "flex flex-row max-w-none" : ""}
                />
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <CardContent>
                <Crown className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No accounts found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters or search criteria.
                </p>
                <Button onClick={clearFilters}>Clear All Filters</Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
