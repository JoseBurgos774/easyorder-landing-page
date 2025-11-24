#!/usr/bin/env node

/**
 * Script de verificación del Facebook Pixel
 * Verifica que la configuración esté correcta antes del deploy
 *
 * Uso: node scripts/verify-facebook-pixel.js
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, "..");

const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
};

const { reset, bright, red, green, yellow, blue, cyan } = colors;

console.log(
  `\n${cyan}${bright}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${reset}`
);
console.log(`${cyan}${bright}  Facebook Pixel - Verificación  ${reset}`);
console.log(
  `${cyan}${bright}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${reset}\n`
);

let hasErrors = false;
let hasWarnings = false;

// Verificar archivos obligatorios
console.log(`${blue}[1/6]${reset} Verificando archivos del pixel...`);

const requiredFiles = [
  "src/lib/facebook-pixel.ts",
  "src/lib/signals-gateway.ts",
  "src/components/FacebookPixel.tsx",
  ".env.example",
];

requiredFiles.forEach((file) => {
  const filePath = path.join(rootDir, file);
  if (fs.existsSync(filePath)) {
    console.log(`  ${green}✓${reset} ${file}`);
  } else {
    console.log(`  ${red}✗${reset} ${file} ${red}(FALTA)${reset}`);
    hasErrors = true;
  }
});

// Verificar .env.local
console.log(`\n${blue}[2/6]${reset} Verificando variables de entorno...`);

const envPath = path.join(rootDir, ".env.local");
if (fs.existsSync(envPath)) {
  console.log(`  ${green}✓${reset} .env.local existe`);

  const envContent = fs.readFileSync(envPath, "utf8");

  // Verificar NEXT_PUBLIC_FB_PIXEL_ID
  if (envContent.includes("NEXT_PUBLIC_FB_PIXEL_ID=")) {
    const match = envContent.match(/NEXT_PUBLIC_FB_PIXEL_ID=(\d+)/);
    if (match && match[1] === "1070934041749098") {
      console.log(
        `  ${green}✓${reset} NEXT_PUBLIC_FB_PIXEL_ID configurado correctamente`
      );
    } else {
      console.log(
        `  ${yellow}⚠${reset} NEXT_PUBLIC_FB_PIXEL_ID presente pero valor inesperado`
      );
      hasWarnings = true;
    }
  } else {
    console.log(
      `  ${red}✗${reset} NEXT_PUBLIC_FB_PIXEL_ID ${red}NO CONFIGURADO${reset}`
    );
    hasErrors = true;
  }

  // Verificar FB_ACCESS_TOKEN
  if (envContent.includes("FB_ACCESS_TOKEN=EAA")) {
    console.log(`  ${green}✓${reset} FB_ACCESS_TOKEN configurado`);
  } else if (envContent.includes("FB_ACCESS_TOKEN=")) {
    console.log(
      `  ${yellow}⚠${reset} FB_ACCESS_TOKEN presente pero vacío o inválido`
    );
    hasWarnings = true;
  } else {
    console.log(
      `  ${yellow}⚠${reset} FB_ACCESS_TOKEN no configurado (opcional para Fase 1-3)`
    );
  }
} else {
  console.log(`  ${red}✗${reset} .env.local ${red}NO EXISTE${reset}`);
  console.log(`  ${yellow}→${reset} Crear archivo basado en .env.example`);
  hasErrors = true;
}

// Verificar que .env.local está en .gitignore
console.log(`\n${blue}[3/6]${reset} Verificando .gitignore...`);

const gitignorePath = path.join(rootDir, ".gitignore");
if (fs.existsSync(gitignorePath)) {
  const gitignoreContent = fs.readFileSync(gitignorePath, "utf8");

  if (
    gitignoreContent.includes(".env.local") ||
    gitignoreContent.includes(".env*.local")
  ) {
    console.log(`  ${green}✓${reset} .env.local protegido en .gitignore`);
  } else {
    console.log(
      `  ${red}✗${reset} .env.local ${red}NO ESTÁ EN .gitignore${reset}`
    );
    console.log(
      `  ${yellow}→${reset} ¡PELIGRO! Agrega .env.local a .gitignore`
    );
    hasErrors = true;
  }
} else {
  console.log(`  ${yellow}⚠${reset} .gitignore no encontrado`);
  hasWarnings = true;
}

// Verificar integración en layout.tsx
console.log(`\n${blue}[4/6]${reset} Verificando integración en layout.tsx...`);

const layoutPath = path.join(rootDir, "src/app/layout.tsx");
if (fs.existsSync(layoutPath)) {
  const layoutContent = fs.readFileSync(layoutPath, "utf8");

  // Verificar import
  if (
    layoutContent.includes(
      "import FacebookPixel from '@/components/FacebookPixel'"
    )
  ) {
    console.log(`  ${green}✓${reset} Import de FacebookPixel presente`);
  } else {
    console.log(
      `  ${red}✗${reset} Import de FacebookPixel ${red}FALTA${reset}`
    );
    hasErrors = true;
  }

  // Verificar uso del componente
  if (layoutContent.includes("<FacebookPixel />")) {
    console.log(`  ${green}✓${reset} Componente <FacebookPixel /> en uso`);
  } else {
    console.log(
      `  ${red}✗${reset} Componente <FacebookPixel /> ${red}NO SE USA${reset}`
    );
    hasErrors = true;
  }

  // Verificar Suspense
  if (
    layoutContent.includes("<Suspense") &&
    layoutContent.includes("<FacebookPixel />")
  ) {
    console.log(`  ${green}✓${reset} FacebookPixel wrapped en Suspense`);
  } else {
    console.log(
      `  ${yellow}⚠${reset} FacebookPixel no wrapped en Suspense (recomendado)`
    );
    hasWarnings = true;
  }
} else {
  console.log(
    `  ${red}✗${reset} src/app/layout.tsx ${red}NO ENCONTRADO${reset}`
  );
  hasErrors = true;
}

// Verificar archivos modificados
console.log(`\n${blue}[5/6]${reset} Verificando archivos modificados...`);

const modifiedFiles = [
  { path: "src/hooks/useScrollTracking.ts", search: "trackFBScrollMilestone" },
  { path: "src/hooks/useScrollTracking.ts", search: "trackCBQScrollDepth" },
  { path: "src/components/SeccionContacto.jsx", search: "trackFBContact" },
  { path: "src/components/SeccionContacto.jsx", search: "trackCBQContact" },
  {
    path: "src/components/sections/DemoFormProgressive.tsx",
    search: "trackFBDemoSubmit",
  },
  {
    path: "src/components/sections/DemoFormProgressive.tsx",
    search: "trackCBQCompleteRegistration",
  },
  { path: "src/components/sections/Hero.tsx", search: "trackCBQ" },
  { path: "src/components/sections/Pricing.tsx", search: "trackCBQ" },
  { path: "src/components/shared/Navbar.tsx", search: "trackCBQNavigation" },
  {
    path: "src/components/shared/Footer.tsx",
    search: "trackCBQFooterNavigation",
  },
];

modifiedFiles.forEach(({ path: filePath, search }) => {
  const fullPath = path.join(rootDir, filePath);
  if (fs.existsSync(fullPath)) {
    const content = fs.readFileSync(fullPath, "utf8");
    if (content.includes(search)) {
      console.log(`  ${green}✓${reset} ${filePath}`);
    } else {
      console.log(
        `  ${yellow}⚠${reset} ${filePath} (tracking FB no encontrado)`
      );
      hasWarnings = true;
    }
  } else {
    console.log(`  ${red}✗${reset} ${filePath} ${red}(NO EXISTE)${reset}`);
    hasErrors = true;
  }
});

// Verificar documentación
console.log(`\n${blue}[6/6]${reset} Verificando documentación...`);

const docFiles = [
  "FACEBOOK_PIXEL_IMPLEMENTATION_PLAN.md",
  "FACEBOOK_PIXEL_QUICKSTART.md",
  "IMPLEMENTACION_PIXEL_RESUMEN.md",
  "SIGNALS_GATEWAY_IMPLEMENTACION.md",
];

docFiles.forEach((file) => {
  const filePath = path.join(rootDir, file);
  if (fs.existsSync(filePath)) {
    const stats = fs.statSync(filePath);
    const sizeKB = (stats.size / 1024).toFixed(1);
    console.log(`  ${green}✓${reset} ${file} (${sizeKB} KB)`);
  } else {
    console.log(
      `  ${yellow}⚠${reset} ${file} (no encontrado - documentación opcional)`
    );
  }
});

// Resumen
console.log(
  `\n${cyan}${bright}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${reset}`
);
console.log(`${cyan}${bright}  Resultado de la Verificación  ${reset}`);
console.log(
  `${cyan}${bright}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${reset}\n`
);

if (hasErrors) {
  console.log(`  ${red}${bright}✗ HAY ERRORES CRÍTICOS${reset}`);
  console.log(`  ${yellow}→ Revisa los errores marcados arriba${reset}`);
  console.log(`  ${yellow}→ No deployar hasta corregirlos${reset}\n`);
  process.exit(1);
} else if (hasWarnings) {
  console.log(`  ${yellow}${bright}⚠ HAY ADVERTENCIAS${reset}`);
  console.log(`  ${yellow}→ Revisa las advertencias arriba${reset}`);
  console.log(
    `  ${green}→ Puedes deployar pero revisa las advertencias${reset}\n`
  );
  process.exit(0);
} else {
  console.log(`  ${green}${bright}✓ TODO CORRECTO${reset}`);
  console.log(`  ${green}→ Configuración del pixel verificada${reset}`);
  console.log(`  ${green}→ Listo para testing/deploy${reset}\n`);

  // Próximos pasos
  console.log(`${cyan}${bright}Próximos pasos:${reset}\n`);
  console.log(`  1. Ejecutar: ${bright}npm run dev${reset}`);
  console.log(`  2. Abrir: ${bright}http://localhost:3002${reset}`);
  console.log(
    `  3. Instalar: ${bright}Facebook Pixel Helper${reset} (Chrome extension)`
  );
  console.log(
    `  4. Verificar en console: ${bright}✅ Facebook Pixel inicializado${reset}`
  );
  console.log(
    `  5. Ir a: ${bright}Facebook Events Manager → Test Events${reset}`
  );
  console.log(`  6. Código de prueba: ${bright}TEST86585${reset}\n`);

  process.exit(0);
}
