import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface CryptoPrice {
  symbol: string;
  price: number;
  change24h: number;
  imageUrl: string;
}

export const CryptoMarketTicker = () => {
  const [cryptos, setCryptos] = useState<CryptoPrice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch crypto data from CoinGecko free API
    const fetchCryptos = async () => {
      try {
        const response = await fetch(
          'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,binancecoin,ripple,solana&vs_currencies=usd&include_market_cap=true&include_24hr_vol=true&include_24hr_change=true&order=market_cap_desc&sparkline=false'
        );
        const data = await response.json();

        const cryptoIds = ['bitcoin', 'ethereum', 'binancecoin', 'ripple', 'solana'];
        const imageResponse = await fetch(
          'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=' +
            cryptoIds.join(',') +
            '&order=market_cap_desc&per_page=250&sparkline=false'
        );
        const imageData = await imageResponse.json();

        const formattedCryptos = imageData.map((crypto: any) => ({
          symbol: crypto.symbol.toUpperCase(),
          price: crypto.current_price || 0,
          change24h: crypto.price_change_percentage_24h || 0,
          imageUrl: crypto.image,
        }));

        setCryptos(formattedCryptos);
      } catch (error) {
        console.error('Failed to fetch crypto data:', error);
        // Fallback data
        setCryptos([
          { symbol: 'BTC', price: 45000, change24h: 2.5, imageUrl: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png' },
          { symbol: 'ETH', price: 2800, change24h: 1.8, imageUrl: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png' },
          { symbol: 'BNB', price: 600, change24h: -0.5, imageUrl: 'https://assets.coingecko.com/coins/images/825/large/binance-coin-logo.png' },
          { symbol: 'XRP', price: 2.5, change24h: 1.2, imageUrl: 'https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png' },
          { symbol: 'SOL', price: 190, change24h: 3.2, imageUrl: 'https://assets.coingecko.com/coins/images/4128/large/solana.png' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCryptos();
    const interval = setInterval(fetchCryptos, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  if (loading || cryptos.length === 0) {
    return (
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-0">
        <CardContent className="pt-6">
          <div className="flex items-center justify-center h-20">
            <div className="text-center">
              <p className="text-gray-500">Loading market data...</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-0 overflow-hidden">
      <CardContent className="pt-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Live Cryptocurrency Market</h3>
        <div className="overflow-x-auto">
          <div className="flex gap-4 pb-2">
            {cryptos.map((crypto, index) => (
              <div
                key={index}
                className="flex-shrink-0 bg-white rounded-lg p-4 shadow-sm min-w-max border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3">
                  {crypto.imageUrl && (
                    <img src={crypto.imageUrl} alt={crypto.symbol} className="w-8 h-8" />
                  )}
                  <div>
                    <p className="font-semibold text-gray-900">{crypto.symbol}</p>
                    <p className="text-sm text-gray-600">${crypto.price.toFixed(2)}</p>
                  </div>
                  <div
                    className={`text-sm font-medium ${
                      crypto.change24h >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {crypto.change24h >= 0 ? '+' : ''}{crypto.change24h.toFixed(2)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
