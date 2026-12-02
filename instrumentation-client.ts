import { recoveryTelemetry, isRecoveryPath } from "@/lib/security/recovery-telemetry";

const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (dsn && process.env.NODE_ENV === "production" && !isRecoveryPath(window.location.pathname)) {
  void import("@sentry/nextjs").then((Sentry) => {
    Sentry.init({
      dsn,
      enabled: true,
      ...recoveryTelemetry,
    });
  });
}
