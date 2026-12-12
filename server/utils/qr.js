const crypto = require('crypto');
const QRCode = require('qrcode');

const getSecret = () => process.env.QR_SECRET || process.env.JWT_SECRET || 'fallback_qr_secret';

const signRegistrationId = (registrationId) => {
  const idStr = registrationId.toString();
  const signature = crypto.createHmac('sha256', getSecret()).update(idStr).digest('hex');
  return `${idStr}.${signature}`;
};

const verifyQrToken = (token) => {
  if (!token || typeof token !== 'string' || !token.includes('.')) {
    return null;
  }
  const [idStr, signature] = token.split('.');
  if (!idStr || !signature) return null;
  const expected = crypto.createHmac('sha256', getSecret()).update(idStr).digest('hex');
  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  return idStr;
};

const generateQrDataUrl = async (payload) => {
  return QRCode.toDataURL(payload, {
    width: 300,
    margin: 2,
    color: { dark: '#0f172a', light: '#ffffff' },
  });
};

module.exports = { signRegistrationId, verifyQrToken, generateQrDataUrl };
