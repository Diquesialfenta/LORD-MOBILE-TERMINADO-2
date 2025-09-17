import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { 
  Calculator, 
  Sword, 
  Zap,
  Clock,
  TrendingUp,
  Package,
  MessageCircle,
  RotateCcw,
  Users,
  Shield,
  Target,
  Flame
} from "lucide-react";
import { sanitizeText } from "@/lib/utils";

interface TroopType {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  tier: number;
  quantity: number;
  baseTrainingTime: number; // in seconds
  baseResourceCost: {
    food: number;
    stone: number;
    wood: number;
    ore: number;
    gold: number;
  };
  mightGain: number;
  gemCostPerHour: number;
}

const troopTypes: TroopType[] = [
  // T1 Troops
  {
    id: "t1_infantry",
    name: "Grunt",
    icon: Shield,
    tier: 1,
    quantity: 0,
    baseTrainingTime: 60, // 1 minute
    baseResourceCost: { food: 100, stone: 0, wood: 100, ore: 0, gold: 25 },
    mightGain: 2,
    gemCostPerHour: 20
  },
  {
    id: "t1_ranged",
    name: "Archer",
    icon: Target,
    tier: 1,
    quantity: 0,
    baseTrainingTime: 60,
    baseResourceCost: { food: 100, stone: 100, wood: 0, ore: 0, gold: 25 },
    mightGain: 2,
    gemCostPerHour: 20
  },
  {
    id: "t1_cavalry",
    name: "Cataphract",
    icon: Zap,
    tier: 1,
    quantity: 0,
    baseTrainingTime: 90,
    baseResourceCost: { food: 150, stone: 0, wood: 0, ore: 100, gold: 50 },
    mightGain: 4,
    gemCostPerHour: 20
  },
  {
    id: "t1_siege",
    name: "Ballista",
    icon: Flame,
    tier: 1,
    quantity: 0,
    baseTrainingTime: 120,
    baseResourceCost: { food: 200, stone: 100, wood: 100, ore: 0, gold: 100 },
    mightGain: 6,
    gemCostPerHour: 20
  },
  // T2 Troops
  {
    id: "t2_infantry",
    name: "Gladiator",
    icon: Shield,
    tier: 2,
    quantity: 0,
    baseTrainingTime: 300, // 5 minutes
    baseResourceCost: { food: 400, stone: 0, wood: 400, ore: 200, gold: 100 },
    mightGain: 8,
    gemCostPerHour: 20
  },
  {
    id: "t2_ranged",
    name: "Sharpshooter",
    icon: Target,
    tier: 2,
    quantity: 0,
    baseTrainingTime: 300,
    baseResourceCost: { food: 400, stone: 400, wood: 0, ore: 200, gold: 100 },
    mightGain: 8,
    gemCostPerHour: 20
  },
  {
    id: "t2_cavalry",
    name: "Reptilian Rider",
    icon: Zap,
    tier: 2,
    quantity: 0,
    baseTrainingTime: 450,
    baseResourceCost: { food: 600, stone: 0, wood: 200, ore: 400, gold: 200 },
    mightGain: 16,
    gemCostPerHour: 20
  },
  {
    id: "t2_siege",
    name: "Catapult",
    icon: Flame,
    tier: 2,
    quantity: 0,
    baseTrainingTime: 600,
    baseResourceCost: { food: 800, stone: 400, wood: 400, ore: 200, gold: 400 },
    mightGain: 24,
    gemCostPerHour: 20
  },
  // T3 Troops
  {
    id: "t3_infantry",
    name: "Royal Guard",
    icon: Shield,
    tier: 3,
    quantity: 0,
    baseTrainingTime: 1800, // 30 minutes
    baseResourceCost: { food: 1600, stone: 0, wood: 1600, ore: 800, gold: 400 },
    mightGain: 24,
    gemCostPerHour: 20
  },
  {
    id: "t3_ranged",
    name: "Stealth Sniper",
    icon: Target,
    tier: 3,
    quantity: 0,
    baseTrainingTime: 1800,
    baseResourceCost: { food: 1600, stone: 1600, wood: 0, ore: 800, gold: 400 },
    mightGain: 24,
    gemCostPerHour: 20
  },
  {
    id: "t3_cavalry",
    name: "Royal Cavalry",
    icon: Zap,
    tier: 3,
    quantity: 0,
    baseTrainingTime: 2700,
    baseResourceCost: { food: 2400, stone: 0, wood: 800, ore: 1600, gold: 800 },
    mightGain: 48,
    gemCostPerHour: 20
  },
  {
    id: "t3_siege",
    name: "Fire Trebuchet",
    icon: Flame,
    tier: 3,
    quantity: 0,
    baseTrainingTime: 3600,
    baseResourceCost: { food: 3200, stone: 1600, wood: 1600, ore: 800, gold: 1600 },
    mightGain: 72,
    gemCostPerHour: 20
  },
  // T4 Troops
  {
    id: "t4_infantry",
    name: "Heroic Fighter",
    icon: Shield,
    tier: 4,
    quantity: 0,
    baseTrainingTime: 10800, // 3 hours
    baseResourceCost: { food: 6400, stone: 0, wood: 6400, ore: 3200, gold: 1600 },
    mightGain: 72,
    gemCostPerHour: 20
  },
  {
    id: "t4_ranged",
    name: "Heroic Cannoneer",
    icon: Target,
    tier: 4,
    quantity: 0,
    baseTrainingTime: 10800,
    baseResourceCost: { food: 6400, stone: 6400, wood: 0, ore: 3200, gold: 1600 },
    mightGain: 72,
    gemCostPerHour: 20
  },
  {
    id: "t4_cavalry",
    name: "Ancient Drake Rider",
    icon: Zap,
    tier: 4,
    quantity: 0,
    baseTrainingTime: 16200,
    baseResourceCost: { food: 9600, stone: 0, wood: 3200, ore: 6400, gold: 3200 },
    mightGain: 144,
    gemCostPerHour: 20
  },
  {
    id: "t4_siege",
    name: "Destroyer",
    icon: Flame,
    tier: 4,
    quantity: 0,
    baseTrainingTime: 21600,
    baseResourceCost: { food: 12800, stone: 6400, wood: 6400, ore: 3200, gold: 6400 },
    mightGain: 216,
    gemCostPerHour: 20
  },
];

export default function TroopsCalculatorPage() {
  const [troops, setTroops] = useState<TroopType[]>(troopTypes);
  const [trainingSpeed, setTrainingSpeed] = useState<number>(360);

  const updateTroopQuantity = (troopId: string, quantity: number) => {
    setTroops(prev => prev.map(troop => 
      troop.id === troopId ? { ...troop, quantity: Math.max(0, quantity) } : troop
    ));
  };

  const addTroops = (troopId: string, amount: number) => {
    setTroops(prev => prev.map(troop => 
      troop.id === troopId ? { ...troop, quantity: troop.quantity + amount } : troop
    ));
  };

  const calculations = useMemo(() => {
    const activeTroops = troops.filter(troop => troop.quantity > 0);
    
    if (activeTroops.length === 0) {
      return {
        totalMightGain: 0,
        totalTrainingTime: 0,
        adjustedTrainingTime: 0,
        totalGems: 0,
        totalResources: { food: 0, stone: 0, wood: 0, ore: 0, gold: 0 },
        speedupPlan: []
      };
    }

    // Calculate base values
    const totalMightGain = activeTroops.reduce((total, troop) => 
      total + (troop.mightGain * troop.quantity), 0
    );

    const totalTrainingTime = activeTroops.reduce((total, troop) => 
      total + (troop.baseTrainingTime * troop.quantity), 0
    );

    // Apply training speed boost
    const speedMultiplier = 1 - (trainingSpeed / 100);
    const adjustedTrainingTime = totalTrainingTime * speedMultiplier;

    // Calculate total resources
    const totalResources = activeTroops.reduce((total, troop) => ({
      food: total.food + (troop.baseResourceCost.food * troop.quantity),
      stone: total.stone + (troop.baseResourceCost.stone * troop.quantity),
      wood: total.wood + (troop.baseResourceCost.wood * troop.quantity),
      ore: total.ore + (troop.baseResourceCost.ore * troop.quantity),
      gold: total.gold + (troop.baseResourceCost.gold * troop.quantity),
    }), { food: 0, stone: 0, wood: 0, ore: 0, gold: 0 });

    // Calculate gems for speedup (20 gems per hour)
    const totalHours = adjustedTrainingTime / 3600;
    const totalGems = Math.ceil(totalHours * 20);

    // Generate optimized speedup plan
    const speedupPlan = [];
    let remainingTime = adjustedTrainingTime;

    const speedupTypes = [
      { name: "24h", seconds: 86400, cost: 300 },
      { name: "8h", seconds: 28800, cost: 120 },
      { name: "3h", seconds: 10800, cost: 50 },
      { name: "1h", seconds: 3600, cost: 20 },
      { name: "15m", seconds: 900, cost: 8 },
      { name: "5m", seconds: 300, cost: 3 },
      { name: "1m", seconds: 60, cost: 1 }
    ];

    for (const speedup of speedupTypes) {
      if (remainingTime >= speedup.seconds) {
        const count = Math.floor(remainingTime / speedup.seconds);
        speedupPlan.push({
          type: speedup.name,
          count,
          totalCost: count * speedup.cost
        });
        remainingTime -= count * speedup.seconds;
      }
    }

    return {
      totalMightGain,
      totalTrainingTime,
      adjustedTrainingTime,
      totalGems,
      totalResources,
      speedupPlan
    };
  }, [troops, trainingSpeed]);

  const formatTime = (seconds: number) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    const parts = [];
    if (days > 0) parts.push(`${days}d`);
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    if (secs > 0 || parts.length === 0) parts.push(`${secs}s`);

    return parts.join(' ');
  };

  const clearAll = () => {
    setTroops(prev => prev.map(troop => ({ ...troop, quantity: 0 })));
  };

  const handleWhatsAppQuote = () => {
    const activeTroops = troops.filter(troop => troop.quantity > 0);
    const troopsText = activeTroops.map(troop =>
      `${sanitizeText(troop.name)}: ${troop.quantity.toLocaleString()}`
    ).join('\n');

    const speedupText = calculations.speedupPlan.map(item =>
      `${sanitizeText(item.type)}: ${item.count}x (${item.totalCost} gems)`
    ).join('\n');

    const rawMessage = `\n🎮 Lords Mobile Troops Calculator Quote\n\n⚔️ Training Plan:\n${troopsText}\n\n📊 Results:\n💪 Might Gain: ${calculations.totalMightGain.toLocaleString()}\n⏱️ Training Time: ${formatTime(calculations.adjustedTrainingTime)}\n💎 Total Gems: ${calculations.totalGems.toLocaleString()}\n\n🚀 Optimized Speedup Plan:\n${speedupText}\n\n📦 Resources Required:\n🍖 Food: ${calculations.totalResources.food.toLocaleString()}\n🪨 Stone: ${calculations.totalResources.stone.toLocaleString()}\n🪵 Wood: ${calculations.totalResources.wood.toLocaleString()}\n⛏️ Ore: ${calculations.totalResources.ore.toLocaleString()}\n🪙 Gold: ${calculations.totalResources.gold.toLocaleString()}\n\nGenerated from LordsTrade Calculator`.trim();

    const cleaned = sanitizeText(rawMessage);
    const message = encodeURIComponent(cleaned);

    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  const getTierTroops = (tier: number) => troops.filter(troop => troop.tier === tier);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 bg-gradient-royal rounded-lg">
            <Users className="h-6 w-6 text-gold" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-cinzel heading-brand">Calculadora de Tropas</h1>
            <p className="text-muted-foreground">
              Calcula costos de entrenamiento, tiempo y requisitos de aceleración para tu ejército
            </p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calculator Input */}
        <div className="lg:col-span-2 space-y-6">
          {/* Training Speed */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Training Speed Boost
              </CardTitle>
              <CardDescription>
                Enter your current training speed percentage boost
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Label htmlFor="training-speed" className="whitespace-nowrap">Velocidad de Entrenamiento (%):</Label>
                  <Input
                    id="training-speed"
                    type="number"
                    min="0"
                    max="10000"
                    value={trainingSpeed}
                    onChange={(e) => setTrainingSpeed(Number(e.target.value) || 0)}
                    className="w-24"
                  />
                  <span className="text-muted-foreground">%</span>
                </div>
                <Progress value={Math.min(trainingSpeed, 100)} className="w-full" />
              </div>
            </CardContent>
          </Card>

          {/* Troop Tiers */}
          {[1, 2, 3, 4].map(tier => (
            <Card key={tier}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sword className="h-5 w-5" />
                  Tropas de Tier {tier}
                </CardTitle>
                <CardDescription>
                  Cantidad — Acciones Rápidas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {getTierTroops(tier).map((troop) => {
                    const Icon = troop.icon;
                    return (
                      <div key={troop.id} className="space-y-3 p-4 border rounded-lg">
                        <div className="flex items-center gap-2">
                          <Icon className="h-5 w-5" />
                          <span className="font-medium">{troop.name}</span>
                        </div>
                        
                        <div className="text-xs text-muted-foreground space-y-1">
                          <div>Might: {troop.mightGain} per troop</div>
                          <div>Time: {formatTime(troop.baseTrainingTime)} per troop</div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            min="0"
                            value={troop.quantity}
                            onChange={(e) => updateTroopQuantity(troop.id, Number(e.target.value) || 0)}
                            className="flex-1"
                            placeholder="0"
                          />
                        </div>

                        <div className="flex gap-1">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => addTroops(troop.id, 100000)}
                            className="flex-1 text-xs"
                          >
                            +100K
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => addTroops(troop.id, 500000)}
                            className="flex-1 text-xs"
                          >
                            +500K
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => addTroops(troop.id, 1000000)}
                            className="flex-1 text-xs"
                          >
                            +1M
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Training Results
              </CardTitle>
              <CardDescription>
                Calculated costs and requirements
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {calculations.totalMightGain > 0 ? (
                <>
                  {/* Main Stats */}
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Gems:</span>
                      <span className="font-bold text-gold">{calculations.totalGems.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Might Gain:</span>
                      <span className="font-medium">{calculations.totalMightGain.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Training Time:</span>
                      <span className="font-medium">{formatTime(calculations.adjustedTrainingTime)}</span>
                    </div>
                  </div>

                  <Separator />

                  {/* Speedup Plan */}
                  <div className="space-y-3">
                    <h4 className="font-medium">Optimized Speedup Plan:</h4>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {calculations.speedupPlan.map((item, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span>{item.type} Speedup</span>
                          <span>{item.count}x ({item.totalCost} gems)</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Resources Required */}
                  <div className="space-y-3">
                    <h4 className="font-medium">Resources Required:</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>🍖 Food:</span>
                        <span>{calculations.totalResources.food.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>🪨 Stone:</span>
                        <span>{calculations.totalResources.stone.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>🪵 Wood:</span>
                        <span>{calculations.totalResources.wood.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>⛏️ Ore:</span>
                        <span>{calculations.totalResources.ore.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>🪙 Gold:</span>
                        <span>{calculations.totalResources.gold.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Actions */}
                  <div className="space-y-2">
                    <Button 
                      onClick={handleWhatsAppQuote}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Quote via WhatsApp
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      onClick={clearAll}
                      className="w-full"
                    >
                      <RotateCcw className="mr-2 h-4 w-4" />
                      Clear All
                    </Button>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Enter troop quantities above to see training calculations.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
