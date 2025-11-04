#!/usr/bin/env node

/**
 * Script de verificación de configuración de Stripe
 * Verifica que todos los Price IDs estén configurados correctamente
 *
 * Uso: node scripts/verify-stripe-config.js
 */

const fs = require("fs");
const path = require("path");

const COLORS = {
  reset: "\x1b[0m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  cyan: "\x1b[36m",
};

function log(message, color = "reset") {
  console.log(`${COLORS[color]}${message}${COLORS.reset}`);
}

function header(message) {
  console.log("\n" + "=".repeat(60));
  log(message, "cyan");
  console.log("=".repeat(60) + "\n");
}

function checkFile() {
  const filePath = path.join(__dirname, "../src/lib/stripe.ts");

  if (!fs.existsSync(filePath)) {
    log("❌ Error: No se encontró el archivo src/lib/stripe.ts", "red");
    process.exit(1);
  }

  return fs.readFileSync(filePath, "utf8");
}

function extractPriceIds(content) {
  const priceIdsMatch = content.match(
    /export const STRIPE_PRICES = \{[\s\S]*?\};/
  );

  if (!priceIdsMatch) {
    log("❌ Error: No se pudo encontrar STRIPE_PRICES en el archivo", "red");
    process.exit(1);
  }

  return priceIdsMatch[0];
}

function checkPlaceholders(priceIdsSection) {
  const placeholders = [];

  // Check for test/placeholder price IDs
  const testPatterns = [
    /price_plus_1mes/g,
    /price_plus_6meses/g,
    /price_plus_1ano/g,
    /price_pro_1mes/g,
    /price_pro_6meses/g,
    /price_pro_1ano/g,
  ];

  testPatterns.forEach((pattern) => {
    if (pattern.test(priceIdsSection)) {
      const match = priceIdsSection.match(pattern);
      if (match) {
        placeholders.push(match[0]);
      }
    }
  });

  return placeholders;
}

function extractConfiguredPrices(content) {
  const prices = {
    plus: {},
    pro: {},
  };

  // Extract Plus section - match everything between plus: { and the closing }
  const plusSection = content.match(/plus:\s*\{[\s\S]*?\n\s*\}/);
  if (plusSection) {
    const section = plusSection[0];
    const monthly = section.match(/monthly:\s*["']([^"']+)["']/);
    const semiannual = section.match(/semiannual:\s*["']([^"']+)["']/);
    // Use negative lookbehind to avoid matching semiannual when looking for annual
    const annual = section.match(/(?<!semi)annual:\s*["']([^"']+)["']/);

    if (monthly) prices.plus.monthly = monthly[1];
    if (semiannual) prices.plus.semiannual = semiannual[1];
    if (annual) prices.plus.annual = annual[1];
  }

  // Extract Pro section - match everything between pro: { and the closing }
  const proSection = content.match(/pro:\s*\{[\s\S]*?\n\s*\}/);
  if (proSection) {
    const section = proSection[0];
    const monthly = section.match(/monthly:\s*["']([^"']+)["']/);
    const semiannual = section.match(/semiannual:\s*["']([^"']+)["']/);
    // Use negative lookbehind to avoid matching semiannual when looking for annual
    const annual = section.match(/(?<!semi)annual:\s*["']([^"']+)["']/);

    if (monthly) prices.pro.monthly = monthly[1];
    if (semiannual) prices.pro.semiannual = semiannual[1];
    if (annual) prices.pro.annual = annual[1];
  }

  return prices;
}

function validatePriceId(priceId) {
  // Valid Stripe price IDs start with "price_"
  return priceId && priceId.startsWith("price_") && priceId.length > 10;
}

function main() {
  header("🔍 Verificación de Configuración de Stripe");

  log("Leyendo archivo de configuración...", "blue");
  const content = checkFile();

  log("✅ Archivo encontrado\n", "green");

  // Extract Price IDs section
  const priceIdsSection = extractPriceIds(content);

  // Check for placeholders
  header("📋 Verificando Price IDs");
  const placeholders = checkPlaceholders(priceIdsSection);

  if (placeholders.length > 0) {
    log(
      "⚠️  Se encontraron placeholders que deben ser reemplazados:",
      "yellow"
    );
    placeholders.forEach((p) => {
      log(`   - ${p}`, "yellow");
    });
    console.log("");
  } else {
    log("✅ No se encontraron placeholders obvios\n", "green");
  }

  // Extract and validate configured prices
  const prices = extractConfiguredPrices(content);

  header("💳 Configuración de Precios");

  log("Plan Plus:", "cyan");
  if (prices.plus.monthly) {
    const valid = validatePriceId(prices.plus.monthly);
    log(
      `   Mensual:    ${prices.plus.monthly} ${valid ? "✅" : "❌"}`,
      valid ? "green" : "red"
    );
  } else {
    log("   Mensual: No configurado ❌", "red");
  }

  if (prices.plus.semiannual) {
    const valid = validatePriceId(prices.plus.semiannual);
    log(
      `   Semestral:  ${prices.plus.semiannual} ${valid ? "✅" : "❌"}`,
      valid ? "green" : "red"
    );
  } else {
    log("   Semestral: No configurado ❌", "red");
  }

  if (prices.plus.annual) {
    const valid = validatePriceId(prices.plus.annual);
    log(
      `   Anual:      ${prices.plus.annual} ${valid ? "✅" : "❌"}`,
      valid ? "green" : "red"
    );
  } else {
    log("   Anual: No configurado ❌", "red");
  }

  console.log("");

  log("Plan Pro:", "cyan");
  if (prices.pro.monthly) {
    const valid = validatePriceId(prices.pro.monthly);
    log(
      `   Mensual:    ${prices.pro.monthly} ${valid ? "✅" : "❌"}`,
      valid ? "green" : "red"
    );
  } else {
    log("   Mensual: No configurado ❌", "red");
  }

  if (prices.pro.semiannual) {
    const valid = validatePriceId(prices.pro.semiannual);
    log(
      `   Semestral:  ${prices.pro.semiannual} ${valid ? "✅" : "❌"}`,
      valid ? "green" : "red"
    );
  } else {
    log("   Semestral: No configurado ❌", "red");
  }

  if (prices.pro.annual) {
    const valid = validatePriceId(prices.pro.annual);
    log(
      `   Anual:      ${prices.pro.annual} ${valid ? "✅" : "❌"}`,
      valid ? "green" : "red"
    );
  } else {
    log("   Anual: No configurado ❌", "red");
  }

  // Check Publishable Key
  header("🔑 Verificando Publishable Key");
  const pubKeyMatch = content.match(/publishableKey:\s*["']([^"']+)["']/);

  if (pubKeyMatch) {
    const key = pubKeyMatch[1];
    const isLive = key.startsWith("pk_live_");
    const isTest = key.startsWith("pk_test_");

    if (isLive) {
      log(`✅ Publishable Key (LIVE): ${key.substring(0, 20)}...`, "green");
      log("   ⚠️  Asegúrate de usar Price IDs de producción", "yellow");
    } else if (isTest) {
      log(`✅ Publishable Key (TEST): ${key.substring(0, 20)}...`, "yellow");
      log("   ℹ️  Estás en modo de prueba", "blue");
    } else {
      log(`❌ Publishable Key inválida: ${key.substring(0, 20)}...`, "red");
    }
  } else {
    log("❌ No se encontró Publishable Key", "red");
  }

  // Final summary
  header("📊 Resumen");

  const allConfigured =
    validatePriceId(prices.plus.monthly) &&
    validatePriceId(prices.plus.semiannual) &&
    validatePriceId(prices.plus.annual) &&
    validatePriceId(prices.pro.monthly) &&
    validatePriceId(prices.pro.semiannual) &&
    validatePriceId(prices.pro.annual) &&
    pubKeyMatch;

  if (allConfigured && placeholders.length === 0) {
    log("🎉 ¡Configuración completa! Todo listo para producción.", "green");
  } else {
    log(
      "⚠️  Configuración incompleta. Revisa los items marcados arriba.",
      "yellow"
    );
    console.log("");
    log("📖 Consulta STRIPE_SETUP.md para más información", "blue");
  }

  console.log("");
}

// Run
try {
  main();
} catch (error) {
  log(`\n❌ Error: ${error.message}`, "red");
  process.exit(1);
}
