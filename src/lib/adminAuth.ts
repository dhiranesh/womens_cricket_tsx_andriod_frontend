const SESSION_KEY = "admin_session_v1";
const ATTEMPTS_KEY = "admin_login_attempts_v1";
const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 60 * 1000; // 60 seconds

interface AdminSession {
  authenticated: boolean;
  expiresAt: number;
}

interface AttemptState {
  count: number;
  lockedUntil: number;
}

function getAttemptState(): AttemptState {
  try {
    const raw = sessionStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return { count: 0, lockedUntil: 0 };
    return JSON.parse(raw) as AttemptState;
  } catch {
    return { count: 0, lockedUntil: 0 };
  }
}

function setAttemptState(state: AttemptState): void {
  try {
    sessionStorage.setItem(ATTEMPTS_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export function getLockoutRemainingSeconds(): number {
  const state = getAttemptState();
  const remaining = state.lockedUntil - Date.now();
  return remaining > 0 ? Math.ceil(remaining / 1000) : 0;
}

async function sha256Hex(input: string): Promise<string> {
  const encoded = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export function isAdminAuthConfigured(): boolean {
  const configuredHash = import.meta.env.VITE_ADMIN_PASSWORD_HASH;
  return typeof configuredHash === "string" && /^[a-f0-9]{64}$/i.test(configuredHash.trim());
}

/**
 * Verifies the admin password against VITE_ADMIN_PASSWORD_HASH (SHA-256 hex)
 * with brute-force lockout protection and issues a 2-hour sessionStorage token.
 */
export async function verifyAdminPassword(
  password: string
): Promise<{ ok: boolean; error?: string }> {
  const lockoutSeconds = getLockoutRemainingSeconds();
  if (lockoutSeconds > 0) {
    return {
      ok: false,
      error: `Too many failed attempts. Try again in ${lockoutSeconds}s.`,
    };
  }

  const expectedHash = (import.meta.env.VITE_ADMIN_PASSWORD_HASH ?? "").trim().toLowerCase();
  if (!/^[a-f0-9]{64}$/.test(expectedHash)) {
    return {
      ok: false,
      error: "Admin login is disabled: VITE_ADMIN_PASSWORD_HASH is not configured.",
    };
  }

  const candidateHash = await sha256Hex(password);
  if (constantTimeEqual(candidateHash, expectedHash)) {
    setAttemptState({ count: 0, lockedUntil: 0 });
    const session: AdminSession = {
      authenticated: true,
      expiresAt: Date.now() + SESSION_TTL_MS,
    };
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch {
      return { ok: false, error: "Unable to persist admin session in this browser." };
    }
    return { ok: true };
  }

  const prev = getAttemptState();
  const nextCount = prev.count + 1;
  if (nextCount >= MAX_ATTEMPTS) {
    setAttemptState({ count: 0, lockedUntil: Date.now() + LOCKOUT_MS });
    return {
      ok: false,
      error: `Too many failed attempts. Locked out for ${LOCKOUT_MS / 1000}s.`,
    };
  }

  setAttemptState({ count: nextCount, lockedUntil: 0 });
  return {
    ok: false,
    error: `Invalid password (${MAX_ATTEMPTS - nextCount} attempts remaining).`,
  };
}

export function isAdminAuthenticated(): boolean {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return false;
    const session = JSON.parse(raw) as AdminSession;
    if (!session.authenticated || typeof session.expiresAt !== "number") {
      return false;
    }
    if (Date.now() > session.expiresAt) {
      sessionStorage.removeItem(SESSION_KEY);
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function clearAdminSession(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore
  }
}
