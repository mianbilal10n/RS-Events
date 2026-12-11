import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  CONTEXTUAL_WHATSAPP_MESSAGES,
  businessConfig,
  getWhatsAppUrl,
  hasValidWhatsApp,
} from '../config/BusinessConfig';

interface WhatsAppQRCodeProps {
  size?: number;
  message?: string;
}

export const WhatsAppQRCode: React.FC<WhatsAppQRCodeProps> = ({
  size = 148,
  message = CONTEXTUAL_WHATSAPP_MESSAGES.general,
}) => {
  const [svgMarkup, setSvgMarkup] = useState<string>('');
  const whatsappUrl = hasValidWhatsApp(businessConfig)
    ? getWhatsAppUrl(message, businessConfig)
    : null;

  useEffect(() => {
    if (!whatsappUrl) {
      setSvgMarkup('');
      return;
    }

    let cancelled = false;
    QRCode.toString(whatsappUrl, {
      type: 'svg',
      width: size,
      margin: 1,
      color: {
        dark: '#0A0A0A',
        light: '#FFFFFF',
      },
    })
      .then((svg) => {
        if (!cancelled) setSvgMarkup(svg);
      })
      .catch(() => {
        if (!cancelled) setSvgMarkup('');
      });

    return () => {
      cancelled = true;
    };
  }, [whatsappUrl, size]);

  if (!whatsappUrl || !svgMarkup) {
    return null;
  }

  return (
    <div
      className="inline-flex p-3 bg-white border border-[#E5E2DA]"
      aria-label="WhatsApp Inquiry QR Code"
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
};
