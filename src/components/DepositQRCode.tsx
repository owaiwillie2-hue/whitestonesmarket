import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const bitcoinAddress = 'bc1q9s4hsv0m3mq7pu0gfj33l3ey800fe6ujy95apc';

// This is a simplified QR code representation using SVG
// For production, install qr-code library: npm install qrcode.react
const QRCode = ({ value }: { value: string }) => {
  // Fallback display - in production, use qrcode.react or similar
  const encodedValue = encodeURIComponent(value);
  
  return (
    <div className="flex items-center justify-center bg-white p-4 rounded-lg border-2 border-gray-200">
      <img
        src={`https://api.qrserver.com/v1/create-qr-code/?size=300&data=${encodedValue}`}
        alt="Bitcoin QR Code"
        className="w-64 h-64"
      />
    </div>
  );
};

export const DepositQRCode = () => {
  const [showQR, setShowQR] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(bitcoinAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Bitcoin Deposit Address</CardTitle>
        <CardDescription>
          Send Bitcoin to this address to deposit funds
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Address Section */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">
            Bitcoin Address
          </label>
          <div className="flex gap-2">
            <div className="flex-1 bg-gray-50 p-3 rounded-md border border-gray-200 font-mono text-sm break-all">
              {bitcoinAddress}
            </div>
            <button
              onClick={copyToClipboard}
              className="px-4 py-2 bg-cyan-600 text-white rounded-md hover:bg-cyan-700 transition-colors whitespace-nowrap"
            >
              {copied ? '✓ Copied' : 'Copy'}
            </button>
          </div>
        </div>

        {/* QR Code Toggle */}
        <div>
          <button
            onClick={() => setShowQR(!showQR)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors font-medium"
          >
            {showQR ? 'Hide' : 'Show'} QR Code
          </button>
        </div>

        {/* QR Code Display */}
        {showQR && (
          <div className="flex justify-center py-6 bg-gray-50 rounded-lg">
            <QRCode value={bitcoinAddress} />
          </div>
        )}

        {/* Network Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            <strong>Network:</strong> Bitcoin (BTC)
          </p>
          <p className="text-sm text-blue-900 mt-1">
            <strong>Minimum Deposit:</strong> 0.001 BTC
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
