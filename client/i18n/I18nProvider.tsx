import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "en" | "es" | "pt";

type Messages = Record<string, any>;

const messages: Record<Locale, Messages> = {
  en: {
    nav: {
      accounts: "Accounts",
      allAccounts: "All Accounts",
      featured: "Featured",
      emperor: "Emperor",
      fullChampion: "Full Champion",
      semiChampion: "Semi Champion",
      lowMight: "Low Might",
      calculators: "Calculators",
      gemsCalculator: "Gems Calculator",
      troopsCalculator: "Troops Calculator",
      sellers: "Sellers",
      publishAd: "Publish Ad",
      contact: "Contact",
      login: "Login",
    },
    common: {
      language: "Language",
      viewAll: "View All",
      searchAccounts: "Search Accounts",
      featured: "Featured",
      verified: "Verified",
      power: "Power",
      realm: "Realm",
      intermediary: "Intermediary",
      like: "Like",
      contact: "Contact",
      view: "View",
      usd: "USD",
      mm: "MM",
    },
    home: {
      heroTitle: "Trade Lords Mobile Accounts Safely",
      heroSubtitle:
        "Buy and sell premium Lords Mobile accounts with verified intermediaries. From Emperor accounts to starter builds, find your perfect match.",
      gemsCalculator: "Gems Calculator",
      troopsCalculator: "Troops Calculator",
      sellYourAccount: "Sell Your Account",
      marketplaceBadge: "#1 Lords Mobile Marketplace",
    },
    detail: {
      price: "Price",
      contactIntermediary: "Contact Intermediary",
      likeThisAccount: "Like this Account",
      soldBy: "Sold by",
      safetyTips: "Safety Tips",
      tips: [
        "Always use our official intermediaries for any transaction.",
        "Never pay directly to the seller or outside the platform.",
        "Verify all account details with the intermediary before confirming.",
        "Do not share personal information or your other accounts during negotiation.",
      ],
      description: "Description",
      back: "Back to Accounts",
    },
    calculators: {
      gems: {
        title: "Gems Calculator",
        subtitle:
          "Calculate exact gem costs for all Lords Mobile activities and purchases",
        sections: {
          aceleradores: "Speed Ups",
          combate: "Combat",
          potenciadores: "Boosts",
          recursos: "Resources",
          cofres: "Chests",
          edificios: "Buildings",
          familiares: "Familiars",
          caceria: "Monster Hunt",
        },
        orderSummary: "Order Summary",
        orderSummaryDesc: "Your selected items and total cost",
        selectQuantities: "Select quantities",
        gemsEach: "gems each",
        gemsWord: "gems",
        totalGems: "Total Gems:",
        quoteWhatsApp: "Quote via WhatsApp",
        clearAll: "Clear All",
        emptyMessage:
          "No items selected yet. Choose items from the tabs above to see your total cost.",
        whatsappTitle: "Lords Mobile Gems Calculator Quote",
        whatsappOrderSummary: "Order Summary:",
        whatsappTotal: "Total Gems Required:",
        whatsappFooter: "Generated from ESSENCIAL Calculator",
      },
    },
  },
  es: {
    nav: {
      accounts: "Cuentas",
      allAccounts: "Todas las Cuentas",
      featured: "Destacadas",
      emperor: "Emperador",
      fullChampion: "Full Champ",
      semiChampion: "Semi Champ",
      lowMight: "Bajo Poder",
      calculators: "Calculadoras",
      gemsCalculator: "Calculadora de Gemas",
      troopsCalculator: "Calculadora de Tropas",
      sellers: "Vendedores",
      publishAd: "Publicar Aviso",
      contact: "Contacto",
      login: "Ingresar",
    },
    common: {
      language: "Idioma",
      viewAll: "Ver Todo",
      searchAccounts: "Buscar Cuentas",
      featured: "Destacado",
      verified: "Verificado",
      power: "Poder",
      realm: "Reino",
      intermediary: "Intermediario",
      like: "Me Gusta",
      contact: "Contactar",
      view: "Ver",
      usd: "USD",
      mm: "MM",
    },
    home: {
      heroTitle: "Compra y vende cuentas de Lords Mobile de forma segura",
      heroSubtitle:
        "Compra y vende cuentas premium de Lords Mobile con intermediarios verificados. Desde cuentas Emperador hasta cuentas para empezar.",
      gemsCalculator: "Calculadora de Gemas",
      troopsCalculator: "Calculadora de Tropas",
      sellYourAccount: "Vender mi Cuenta",
      marketplaceBadge: "#1 Mercado de Lords Mobile",
    },
    detail: {
      price: "Precio",
      contactIntermediary: "Contactar Intermediario",
      likeThisAccount: "Me Gusta esta Cuenta",
      soldBy: "Vendido por",
      safetyTips: "Consejos de Seguridad",
      tips: [
        "Usa siempre intermediarios oficiales para cualquier transacción.",
        "Nunca realices pagos directamente al vendedor o fuera de la plataforma.",
        "Verifica todos los detalles de la cuenta con el intermediario antes de confirmar la compra.",
        "No compartas información personal o de tus otras cuentas durante la negociación.",
      ],
      description: "Descripción",
      back: "Volver a Cuentas",
    },
    calculators: {
      gems: {
        title: "Calculadora de Gemas",
        subtitle:
          "Calcula el costo exacto de gemas para todas tus actividades y compras",
        sections: {
          aceleradores: "Aceleradores",
          combate: "Combate",
          potenciadores: "Potenciadores",
          recursos: "Recursos",
          cofres: "Cofres",
          edificios: "Edificios",
          familiares: "Familiares",
          caceria: "Cacería",
        },
        orderSummary: "Resumen de Orden",
        orderSummaryDesc: "Tus ítems seleccionados y costo total",
        selectQuantities: "Selecciona cantidades",
        gemsEach: "gemas c/u",
        gemsWord: "gemas",
        totalGems: "Gemas Totales:",
        quoteWhatsApp: "Cotizar por WhatsApp",
        clearAll: "Limpiar Todo",
        emptyMessage:
          "Aún no hay ítems seleccionados. Elige desde las pestañas para ver tu total.",
        whatsappTitle: "Cotización de Calculadora de Gemas",
        whatsappOrderSummary: "Resumen de Orden:",
        whatsappTotal: "Gemas Requeridas:",
        whatsappFooter: "Generado desde la Calculadora ESSENCIAL",
      },
    },
  },
  pt: {
    nav: {
      accounts: "Contas",
      allAccounts: "Todas as Contas",
      featured: "Destaques",
      emperor: "Imperador",
      fullChampion: "Full Champ",
      semiChampion: "Semi Champ",
      lowMight: "Baixo Poder",
      calculators: "Calculadoras",
      gemsCalculator: "Calculadora de Gemas",
      troopsCalculator: "Calculadora de Tropas",
      sellers: "Vendedores",
      publishAd: "Publicar Anúncio",
      contact: "Contato",
      login: "Entrar",
    },
    common: {
      language: "Idioma",
      viewAll: "Ver Todos",
      searchAccounts: "Buscar Contas",
      featured: "Destaque",
      verified: "Verificado",
      power: "Poder",
      realm: "Reino",
      intermediary: "Intermediário",
      like: "Curtir",
      contact: "Contato",
      view: "Ver",
      usd: "USD",
      mm: "MM",
    },
    home: {
      heroTitle: "Compre e venda contas de Lords Mobile com segurança",
      heroSubtitle:
        "Compre e venda contas premium de Lords Mobile com intermediários verificados. De contas Imperador a contas iniciais, encontre a ideal.",
      gemsCalculator: "Calculadora de Gemas",
      troopsCalculator: "Calculadora de Tropas",
      sellYourAccount: "Vender minha Conta",
      marketplaceBadge: "Marketplace #1 de Lords Mobile",
    },
    detail: {
      price: "Preço",
      contactIntermediary: "Contactar Intermediário",
      likeThisAccount: "Gostei desta Conta",
      soldBy: "Vendido por",
      safetyTips: "Dicas de Segurança",
      tips: [
        "Sempre use nossos intermediários oficiais para qualquer transação.",
        "Nunca pague diretamente ao vendedor ou fora da plataforma.",
        "Verifique todos os detalhes da conta com o intermediário antes de confirmar.",
        "Não compartilhe informações pessoais ou de outras contas durante a negociação.",
      ],
      description: "Descrição",
      back: "Voltar às Contas",
    },
    calculators: {
      gems: {
        title: "Calculadora de Gemas",
        subtitle:
          "Calcule o custo exato de gemas para todas as atividades e compras",
        sections: {
          aceleradores: "Aceleradores",
          combate: "Combate",
          potenciadores: "Potenciadores",
          recursos: "Recursos",
          cofres: "Cofres",
          edificios: "Edifícios",
          familiares: "Familiares",
          caceria: "Caça a Monstros",
        },
        orderSummary: "Resumo do Pedido",
        orderSummaryDesc: "Seus itens selecionados e custo total",
        selectQuantities: "Selecione quantidades",
        gemsEach: "gemas cada",
        gemsWord: "gemas",
        totalGems: "Gemas Totais:",
        quoteWhatsApp: "Cotar via WhatsApp",
        clearAll: "Limpar Tudo",
        emptyMessage:
          "Nenhum item selecionado ainda. Escolha nas abas acima para ver o total.",
        whatsappTitle: "Cotação da Calculadora de Gemas",
        whatsappOrderSummary: "Resumo do Pedido:",
        whatsappTotal: "Total de Gemas Necessárias:",
        whatsappFooter: "Gerado pela Calculadora ESSENCIAL",
      },
    },
  },
};

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const saved = localStorage.getItem("locale") as Locale | null;
    if (saved === "en" || saved === "es" || saved === "pt") return saved;
    const browser = navigator.language.toLowerCase();
    if (browser.startsWith("es")) return "es";
    if (browser.startsWith("pt")) return "pt";
    return "en";
  });

  useEffect(() => {
    localStorage.setItem("locale", locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);

  const t = useCallback(
    (key: string) => {
      const dict = messages[locale];
      const parts = key.split(".");
      let value: any = dict;
      for (const p of parts) {
        value = value?.[p];
        if (value == null) break;
      }
      if (Array.isArray(value)) return value.join("\n");
      return typeof value === "string" ? value : key;
    },
    [locale]
  );

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
