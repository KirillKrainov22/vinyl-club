/** Explicit opt-in; production and test builds always use the real API. */
export function isMockMode(): boolean {
  return process.env.NODE_ENV === "development"
    && process.env.NEXT_PUBLIC_USE_MOCKS === "true";
}
