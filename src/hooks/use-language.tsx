import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'de' | 'es' | 'fr' | 'it' | 'pt';

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'home': 'Home',
    'investments': 'Investments',
    'cryptocurrencies': 'Cryptocurrencies',
    'real_estate': 'Real Estate',
    'oil_and_gas': 'Oil and Gas',
    'nft': 'NFT',
    'retirement': 'Retirement',
    'loan': 'Loan',
    'company': 'Company',
    'login': 'Login',
    'open_account': 'Open Free Account',
    'assets_under_management': 'Assets Under Management',
    'active_investors': 'Active Investors',
    'years_experience': 'Years Experience',
    'crypto_market': 'Cryptocurrency Market',
    'partners': 'Our Partners',
    'floating_deposit': 'deposited',
    'floating_withdraw': 'withdrew',
  },
  de: {
    'home': 'Startseite',
    'investments': 'Investitionen',
    'cryptocurrencies': 'Kryptowährungen',
    'real_estate': 'Immobilien',
    'oil_and_gas': 'Öl und Gas',
    'nft': 'NFT',
    'retirement': 'Altersvorsorge',
    'loan': 'Darlehen',
    'company': 'Unternehmen',
    'login': 'Anmelden',
    'open_account': 'Kostenloses Konto eröffnen',
    'assets_under_management': 'Verwaltetes Vermögen',
    'active_investors': 'Aktive Anleger',
    'years_experience': 'Jahre Erfahrung',
    'crypto_market': 'Kryptowährungsmarkt',
    'partners': 'Unsere Partner',
    'floating_deposit': 'eingezahlt',
    'floating_withdraw': 'abgehoben',
  },
  es: {
    'home': 'Inicio',
    'investments': 'Inversiones',
    'cryptocurrencies': 'Criptomonedas',
    'real_estate': 'Bienes Raíces',
    'oil_and_gas': 'Petróleo y Gas',
    'nft': 'NFT',
    'retirement': 'Jubilación',
    'loan': 'Préstamo',
    'company': 'Empresa',
    'login': 'Iniciar sesión',
    'open_account': 'Abrir Cuenta Gratuita',
    'assets_under_management': 'Activos Bajo Administración',
    'active_investors': 'Inversores Activos',
    'years_experience': 'Años de Experiencia',
    'crypto_market': 'Mercado de Criptomonedas',
    'partners': 'Nuestros Socios',
    'floating_deposit': 'depositado',
    'floating_withdraw': 'retirado',
  },
  fr: {
    'home': 'Accueil',
    'investments': 'Investissements',
    'cryptocurrencies': 'Crypto-monnaies',
    'real_estate': 'Immobilier',
    'oil_and_gas': 'Pétrole et Gaz',
    'nft': 'NFT',
    'retirement': 'Retraite',
    'loan': 'Prêt',
    'company': 'Entreprise',
    'login': 'Connexion',
    'open_account': 'Ouvrir un Compte Gratuit',
    'assets_under_management': 'Actifs Sous Gestion',
    'active_investors': 'Investisseurs Actifs',
    'years_experience': 'Années d\'Expérience',
    'crypto_market': 'Marché des Crypto-monnaies',
    'partners': 'Nos Partenaires',
    'floating_deposit': 'déposé',
    'floating_withdraw': 'retiré',
  },
  it: {
    'home': 'Home',
    'investments': 'Investimenti',
    'cryptocurrencies': 'Criptovalute',
    'real_estate': 'Immobili',
    'oil_and_gas': 'Petrolio e Gas',
    'nft': 'NFT',
    'retirement': 'Pensione',
    'loan': 'Prestito',
    'company': 'Azienda',
    'login': 'Accedi',
    'open_account': 'Apri un Account Gratuito',
    'assets_under_management': 'Patrimonio in Gestione',
    'active_investors': 'Investitori Attivi',
    'years_experience': 'Anni di Esperienza',
    'crypto_market': 'Mercato delle Criptovalute',
    'partners': 'I Nostri Partner',
    'floating_deposit': 'depositato',
    'floating_withdraw': 'ritirato',
  },
  pt: {
    'home': 'Início',
    'investments': 'Investimentos',
    'cryptocurrencies': 'Criptomoedas',
    'real_estate': 'Imóveis',
    'oil_and_gas': 'Petróleo e Gás',
    'nft': 'NFT',
    'retirement': 'Aposentadoria',
    'loan': 'Empréstimo',
    'company': 'Empresa',
    'login': 'Conectar',
    'open_account': 'Abrir Conta Gratuita',
    'assets_under_management': 'Ativos Sob Gerenciamento',
    'active_investors': 'Investidores Ativos',
    'years_experience': 'Anos de Experiência',
    'crypto_market': 'Mercado de Criptomoedas',
    'partners': 'Nossos Parceiros',
    'floating_deposit': 'depositado',
    'floating_withdraw': 'retirado',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [currentLanguage, setCurrentLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('whitestones-language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('whitestones-language', currentLanguage);
  }, [currentLanguage]);

  const setLanguage = (lang: Language) => {
    setCurrentLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[currentLanguage][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
