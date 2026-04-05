export const AUTH_COOKIE_NAME = 'swiftcart_token';

const durationUnits = {
  ms: 1,
  s: 1000,
  m: 60 * 1000,
  h: 60 * 60 * 1000,
  d: 24 * 60 * 60 * 1000
};

const getCookieBaseOptions = () => ({
  httpOnly: true,
  sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/'
});

const parseExpiryToMs = (value) => {
  if (!value) {
    return null;
  }

  const match = String(value).trim().match(/^(\d+)(ms|s|m|h|d)$/i);
  if (!match) {
    return null;
  }

  const amount = Number(match[1]);
  const unit = match[2].toLowerCase();

  return amount * durationUnits[unit];
};

export const setAuthCookie = (res, token) => {
  const maxAge = parseExpiryToMs(process.env.JWT_EXPIRES_IN || '7d');
  const options = getCookieBaseOptions();

  if (maxAge) {
    options.maxAge = maxAge;
  }

  res.cookie(AUTH_COOKIE_NAME, token, options);
};

export const clearAuthCookie = (res) => {
  res.clearCookie(AUTH_COOKIE_NAME, getCookieBaseOptions());
};

export const getAuthTokenFromCookies = (req) => {
  const cookieHeader = req.headers.cookie;

  if (!cookieHeader) {
    return null;
  }

  const cookies = cookieHeader.split(';');

  for (const cookie of cookies) {
    const [rawName, ...rawValue] = cookie.trim().split('=');
    if (rawName === AUTH_COOKIE_NAME) {
      return decodeURIComponent(rawValue.join('='));
    }
  }

  return null;
};
