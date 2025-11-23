const TOKEN_EXPIRY_MS = 15 * 60 * 1000

export interface TokenData {
  token: string
  expiresAt: number
}

export const createTokenData = (token: string): TokenData => ({
  token,
  expiresAt: Date.now() + TOKEN_EXPIRY_MS
})

export const isTokenExpired = (expiresAt: number): boolean => {
  return Date.now() >= expiresAt
}

export const isTokenExpiringSoon = (expiresAt: number): boolean => {
  const timeLeft = expiresAt - Date.now()
  return timeLeft < 2 * 60 * 1000 && timeLeft > 0
}

export const getTimeUntilExpiry = (expiresAt: number): number => {
  return Math.max(0, expiresAt - Date.now())
}

