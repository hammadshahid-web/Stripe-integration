export async function register() {
  if (process.env.E2E_MODE === "true" && process.env.NODE_ENV === "production") {
    throw new Error("E2E_MODE must never be enabled in production.");
  }
}
