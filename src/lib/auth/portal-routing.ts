import type { CoreAuthenticatedUser } from "@/lib/api/auth";

export type RoleOption = "admin" | "mesero";

export const resolvePortalBaseUrls = () => {
  return {
    admin:
      process.env.NEXT_PUBLIC_ADMIN_URL ||
      process.env.NEXT_PUBLIC_ADMINISTRACION_URL ||
      "http://localhost:5173",
    mesero:
      process.env.NEXT_PUBLIC_MESERO_URL ||
      process.env.NEXT_PUBLIC_MESEROS_URL ||
      "http://localhost:5174",
    cocina: process.env.NEXT_PUBLIC_COCINA_URL || "http://localhost:5175",
  };
};

export const getRoleDestinations = (rolId: number): RoleOption[] => {
  if ([1, 3, 10].includes(rolId)) return ["admin"];
  if (rolId === 6) return [];
  if ([7, 9].includes(rolId)) return ["mesero"];
  if (rolId === 4) return ["admin", "mesero"];
  return [];
};

export const getSafeNextPath = (nextParam: string | null): string => {
  if (!nextParam) return "/";

  try {
    const nextUrl = new URL(nextParam);
    const allowedHosts = new Set([
      "easyorder.mx",
      "dev.easyorder.mx",
      "admin.easyorder.mx",
      "dev-admin.easyorder.mx",
      "cocina.easyorder.mx",
      "dev-cocina.easyorder.mx",
      "mesero.easyorder.mx",
      "dev-mesero.easyorder.mx",
      "localhost",
      "127.0.0.1",
    ]);

    if (!allowedHosts.has(nextUrl.hostname)) {
      return "/";
    }

    return `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`;
  } catch {
    if (nextParam.startsWith("/")) return nextParam;
    return "/";
  }
};

export const sanitizeNextPath = (nextPath: string): string => {
  const normalized = nextPath.toLowerCase();
  const blockedAuthPaths = [
    "/login",
    "/forgot-password",
    "/reset-password",
    "/auth",
  ];
  if (
    blockedAuthPaths.some(
      (path) => normalized === path || normalized.startsWith(`${path}/`),
    )
  ) {
    return "/";
  }
  return nextPath;
};

export const buildDestinationUrl = (
  baseUrl: string,
  nextPath: string,
): string => {
  const safeBase = baseUrl.replace(/\/$/, "");
  const safePath = nextPath.startsWith("/") ? nextPath : `/${nextPath}`;
  return `${safeBase}${safePath}`;
};

export const getDestinationByKnownApp = (
  app: string | undefined,
  nextPath: string,
): string | null => {
  if (!app) return null;
  const targets = resolvePortalBaseUrls();

  if (app === "administracion") {
    return buildDestinationUrl(targets.admin, nextPath);
  }
  if (app === "meseros") {
    return buildDestinationUrl(targets.mesero, nextPath);
  }
  if (app === "cocina") {
    return buildDestinationUrl(targets.cocina, nextPath);
  }

  return null;
};

export const getDestinationByRole = (
  usuario: CoreAuthenticatedUser,
  nextPath: string,
  preferredRole?: RoleOption,
): string | null => {
  const targets = resolvePortalBaseUrls();

  if (preferredRole) {
    return buildDestinationUrl(targets[preferredRole], nextPath);
  }

  if ([1, 3, 10].includes(usuario.rol_id)) {
    return buildDestinationUrl(targets.admin, nextPath);
  }

  if (usuario.rol_id === 6) {
    return buildDestinationUrl(targets.cocina, nextPath);
  }

  if ([7, 9].includes(usuario.rol_id)) {
    return buildDestinationUrl(targets.mesero, nextPath);
  }

  return null;
};
