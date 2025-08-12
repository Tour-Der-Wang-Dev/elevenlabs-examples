import { NextResponse } from "next/server";
import { ElevenLabsClient } from "elevenlabs";

export async function GET() {
  try {
    // Validate required environment variables
    const agentId = process.env.AGENT_ID;
    const apiKey = process.env.ELEVENLABS_API_KEY;

    if (!agentId) {
      console.error("Configuration error: AGENT_ID is not set");
      return NextResponse.json(
        {
          error: "Configuration error: AGENT_ID not configured",
          details: "Please set the AGENT_ID environment variable",
        },
        { status: 500 }
      );
    }

    if (!apiKey) {
      console.error("Configuration error: ELEVENLABS_API_KEY is not set");
      return NextResponse.json(
        {
          error: "Configuration error: API key not configured",
          details: "Please set the ELEVENLABS_API_KEY environment variable",
        },
        { status: 500 }
      );
    }

    // Initialize ElevenLabs client with API key
    const client = new ElevenLabsClient({
      apiKey: apiKey,
    });

    console.log(`Generating signed URL for agent: ${agentId}`);

    const response = await client.conversationalAi.getSignedUrl({
      agent_id: agentId,
    });

    if (!response?.signed_url) {
      console.error("API Error: No signed URL received from ElevenLabs");
      return NextResponse.json(
        { error: "Failed to generate signed URL" },
        { status: 500 }
      );
    }

    console.log("Successfully generated signed URL");
    return NextResponse.json({
      signedUrl: response.signed_url,
      agentId: agentId,
    });
  } catch (error) {
    console.error("Error generating signed URL:", error);

    // More specific error responses
    if (error instanceof Error) {
      if (
        error.message.includes("unauthorized") ||
        error.message.includes("401")
      ) {
        return NextResponse.json(
          {
            error: "Authentication failed",
            details: "Please check your ElevenLabs API key",
          },
          { status: 401 }
        );
      }

      if (error.message.includes("agent") || error.message.includes("404")) {
        return NextResponse.json(
          {
            error: "Agent not found",
            details: "Please check your Agent ID",
          },
          { status: 404 }
        );
      }
    }

    return NextResponse.json(
      {
        error: "Failed to get signed URL",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
