import type { init } from "@sentry/nextjs";

const recoveryPath = /(?:\/(?:api\/(?:v1\/)?auth\/)?)\b(?:reset-password|forgot-password)(?=[:/?#\s"'\\]|$)/i;

export function isRecoveryPath(value: unknown): boolean {
  return typeof value === "string" && recoveryPath.test(value);
}

const recoverySpanAttributes = [
  "url.full", "url.path", "url.query", "http.url", "http.target",
  "http.route", "http.request.url", "next.route", "transaction",
];

export const recoveryTelemetry = {
  tracesSampler({ name, attributes, inheritOrSampleWith }) {
    if (isRecoveryPath(name) || recoverySpanAttributes.some((key) => isRecoveryPath(attributes?.[key]))) return 0;
    return inheritOrSampleWith(0.1);
  },
  ignoreSpans: [
    recoveryPath,
    ...recoverySpanAttributes.map((attribute) => ({ attributes: { [attribute]: recoveryPath } })),
  ],
  beforeSendSpan(span) {
    if (isRecoveryPath(span.name) || recoverySpanAttributes.some((key) => isRecoveryPath(span.attributes[key]))) {
      return { ...span, name: "Account recovery", attributes: {}, links: [] };
    }
    return span;
  },
  beforeSend(event) {
    if (isRecoveryPath(event.request?.url) || isRecoveryPath(event.transaction)
      || (typeof window !== "undefined" && isRecoveryPath(window.location.pathname))) return null;

    event.breadcrumbs = event.breadcrumbs?.filter((breadcrumb) =>
      !isRecoveryPath(breadcrumb.message) &&
      !Object.values(breadcrumb.data ?? {}).some(isRecoveryPath),
    );
    return event;
  },
  beforeBreadcrumb(breadcrumb) {
    if (isRecoveryPath(breadcrumb.message)
      || Object.values(breadcrumb.data ?? {}).some(isRecoveryPath)
      || (typeof window !== "undefined" && isRecoveryPath(window.location.pathname))) return null;
    return breadcrumb;
  },
} satisfies Parameters<typeof init>[0];
