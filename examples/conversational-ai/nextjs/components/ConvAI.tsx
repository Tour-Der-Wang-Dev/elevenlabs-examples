"use client";

import { Button } from "@/components/ui/button";
import * as React from "react";
import { useCallback, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useConversation } from "@11labs/react";
import { cn } from "@/lib/utils";

interface ApiError {
  error: string;
  details?: string;
}

interface SignedUrlResponse {
  signedUrl: string;
  agentId: string;
}

async function requestMicrophonePermission(): Promise<boolean> {
  try {
    await navigator.mediaDevices.getUserMedia({ audio: true });
    console.log("✅ Microphone permission granted");
    return true;
  } catch (error) {
    console.error("❌ Microphone permission denied:", error);
    return false;
  }
}

async function getSignedUrl(): Promise<string> {
  try {
    console.log("🔄 Requesting signed URL...");
    const response = await fetch("/api/signed-url");
    
    if (!response.ok) {
      const errorData: ApiError = await response.json();
      throw new Error(`API Error (${response.status}): ${errorData.error}${errorData.details ? ` - ${errorData.details}` : ''}`);
    }
    
    const data: SignedUrlResponse = await response.json();
    console.log("✅ Signed URL received for agent:", data.agentId);
    return data.signedUrl;
  } catch (error) {
    console.error("❌ Failed to get signed URL:", error);
    throw error;
  }
}

export function ConvAI() {
  const [error, setError] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const conversation = useConversation({
    onConnect: () => {
      console.log("✅ Conversation connected");
      setError(null);
      setIsConnecting(false);
    },
    onDisconnect: () => {
      console.log("🔌 Conversation disconnected");
      setIsConnecting(false);
    },
    onError: (error) => {
      console.error("❌ Conversation error:", error);
      setError(error?.message || "An error occurred during the conversation");
      setIsConnecting(false);
    },
    onMessage: (message) => {
      console.log("💬 Message received:", message);
    },
  });

  const startConversation = useCallback(async () => {
    try {
      setError(null);
      setIsConnecting(true);
      
      console.log("🎤 Requesting microphone permission...");
      const hasPermission = await requestMicrophonePermission();
      
      if (!hasPermission) {
        setError("Microphone permission is required for voice conversation");
        setIsConnecting(false);
        return;
      }

      console.log("🔗 Getting signed URL...");
      const signedUrl = await getSignedUrl();
      
      console.log("🚀 Starting conversation session...");
      const conversationId = await conversation.startSession({ signedUrl });
      console.log("✅ Conversation started with ID:", conversationId);
      
    } catch (error) {
      console.error("❌ Failed to start conversation:", error);
      const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
      setError(errorMessage);
      setIsConnecting(false);
    }
  }, [conversation]);

  const stopConversation = useCallback(async () => {
    try {
      console.log("⏹️ Ending conversation...");
      await conversation.endSession();
      console.log("✅ Conversation ended");
      setError(null);
    } catch (error) {
      console.error("❌ Error ending conversation:", error);
      setError(error instanceof Error ? error.message : "Failed to end conversation");
    }
  }, [conversation]);

  const isConnected = conversation.status === "connected";
  const isDisconnected = conversation.status === "disconnected";

  return (
    <div className="flex justify-center items-center gap-x-4">
      <Card className="rounded-3xl max-w-md w-full">
        <CardContent>
          <CardHeader>
            <CardTitle className="text-center">
              {isConnecting ? (
                "Connecting..."
              ) : isConnected ? (
                conversation.isSpeaking ? "Agent is speaking" : "Agent is listening"
              ) : (
                "Disconnected"
              )}
            </CardTitle>
            {error && (
              <div className="text-sm text-red-600 text-center mt-2 p-2 bg-red-50 rounded-md">
                {error}
              </div>
            )}
          </CardHeader>
          
          <div className="flex flex-col gap-y-4 text-center">
            <div
              className={cn(
                "orb my-16 mx-12 transition-all duration-300",
                isConnected && conversation.isSpeaking
                  ? "orb-active animate-orb"
                  : isConnected
                  ? "animate-orb-slow orb-inactive"
                  : "orb-inactive"
              )}
              role="img"
              aria-label={
                isConnected
                  ? conversation.isSpeaking
                    ? "Agent speaking indicator"
                    : "Agent listening indicator"
                  : "Agent disconnected indicator"
              }
            />

            <Button
              variant="outline"
              className="rounded-full"
              size="lg"
              disabled={isConnected || isConnecting}
              onClick={startConversation}
              aria-label="Start voice conversation"
            >
              {isConnecting ? "Connecting..." : "Start conversation"}
            </Button>
            
            <Button
              variant="outline"
              className="rounded-full"
              size="lg"
              disabled={isDisconnected || isConnecting}
              onClick={stopConversation}
              aria-label="End voice conversation"
            >
              End conversation
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
