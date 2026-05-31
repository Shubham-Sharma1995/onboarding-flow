import React from 'react';

interface CardVisualizerProps {
  cardNumber: string;
  cardHolderName: string;
  expiryDate: string;
  cvv: string;
  isFlipped: boolean;
}

export const CardVisualizer: React.FC<CardVisualizerProps> = ({
  cardNumber,
  cardHolderName,
  expiryDate,
  cvv,
  isFlipped,
}) => {
  // Determine card brand based on first few digits
  const getCardBrand = (number: string): 'visa' | 'mastercard' | 'generic' => {
    const cleanNumber = number.replace(/\s+/g, '');
    if (cleanNumber.startsWith('4')) {
      return 'visa';
    }
    if (/^(5[1-5]|2[2-7])/.test(cleanNumber)) {
      return 'mastercard';
    }
    return 'generic';
  };

  const brand = getCardBrand(cardNumber);

  // Format card number to display as 4-digit blocks
  const formatCardNumber = (number: string) => {
    const clean = number.replace(/\s+/g, '').padEnd(16, '•');
    const parts = [];
    for (let i = 0; i < 16; i += 4) {
      parts.push(clean.substring(i, i + 4));
    }
    return parts.join(' ');
  };

  const displayNum = formatCardNumber(cardNumber);
  const displayName = cardHolderName.trim() || 'CARDHOLDER NAME';
  const displayExpiry = expiryDate.trim() || 'MM/YY';
  const displayCvv = cvv.padEnd(3, '•');

  return (
    <div className="card-preview-container">
      <div className={`credit-card ${isFlipped ? 'flipped' : ''}`}>
        {/* Front of Card */}
        <div className="card-front">
          <div className="card-front-top">
            <div className="card-chip"></div>
            <div className="card-logo">
              {brand === 'visa' && 'VISA'}
              {brand === 'mastercard' && 'Mastercard'}
              {brand === 'generic' && 'PAYMENT'}
            </div>
          </div>
          
          <div className="card-number-display">{displayNum}</div>
          
          <div className="card-front-bottom">
            <div>
              <div className="card-label-small">Card Holder</div>
              <div className="card-holder-name">{displayName}</div>
            </div>
            <div>
              <div className="card-label-small">Expires</div>
              <div className="card-expiry-display">{displayExpiry}</div>
            </div>
          </div>
        </div>

        {/* Back of Card */}
        <div className="card-back">
          <div className="card-magnetic-strip"></div>
          
          <div className="card-signature-container">
            <div className="card-label-small" style={{ marginRight: '30%', width: '70%' }}>
              Security Code
            </div>
            <div className="card-signature-strip">
              <span>{displayCvv}</span>
            </div>
          </div>
          
          <div style={{ padding: '0 1.5rem', textAlign: 'right', fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)' }}>
            LOREM IPSUM BANK
          </div>
        </div>
      </div>
    </div>
  );
};
