export const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const isOTPExpired = (expiresAt: Date): boolean => {
  return new Date() > expiresAt;
};

export const getOTPExpiryTime = (): Date => {
  const now = new Date();
  now.setMinutes(now.getMinutes() + 10); // 10 minutes expiry
  return now;
};
