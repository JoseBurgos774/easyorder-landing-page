/**
 * API Route proxy hacia easyorder-demo-form-service (CRM-1590).
 *
 * "Prefiero que me llamen" cuando el microfono falla - mismo patron de
 * proxy que /api/demo-order.
 */

import { NextRequest, NextResponse } from "next/server";

const DEMO_FORM_SERVICE_URL =
  process.env.DEMO_FORM_SERVICE_URL || "https://demo-form-agentbuilder-dev.up.railway.app";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const response = await fetch(
      `${DEMO_FORM_SERVICE_URL}/api/order-demo-requests/${id}/request-callback`,
      { method: "POST" }
    );

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("❌ Error in request-callback route:", error);
    return NextResponse.json(
      {
        message: "Internal server error",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
