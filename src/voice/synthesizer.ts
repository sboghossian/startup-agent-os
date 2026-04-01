import { logger } from "../core/logger.js";

/**
 * Text-to-speech synthesis interface.
 * Converts agent responses back to voice for the Voice Terminal.
 */
export interface SynthesizerConfig {
  provider: "openai-tts" | "elevenlabs" | "local";
  apiKey?: string;
  voice?: string;
  speed?: number;
}

export interface SynthesisResult {
  audioBuffer: Buffer;
  format: "mp3" | "wav" | "opus";
  duration: number;
}

export class Synthesizer {
  private config: SynthesizerConfig;

  constructor(config: SynthesizerConfig) {
    this.config = config;
  }

  async speak(text: string): Promise<SynthesisResult> {
    logger.info(
      { provider: this.config.provider, chars: text.length },
      "Synthesizing speech",
    );

    switch (this.config.provider) {
      case "openai-tts":
        return this.speakOpenAI(text);
      case "elevenlabs":
        return this.speakElevenLabs(text);
      case "local":
        throw new Error("Local TTS not yet implemented");
    }
  }

  private async speakOpenAI(text: string): Promise<SynthesisResult> {
    const res = await fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "tts-1",
        input: text,
        voice: this.config.voice ?? "alloy",
        speed: this.config.speed ?? 1.0,
        response_format: "mp3",
      }),
    });

    if (!res.ok) throw new Error(`OpenAI TTS error: ${res.status}`);
    const arrayBuffer = await res.arrayBuffer();

    return {
      audioBuffer: Buffer.from(arrayBuffer),
      format: "mp3",
      duration: 0, // Would need audio parsing for exact duration
    };
  }

  private async speakElevenLabs(text: string): Promise<SynthesisResult> {
    const voiceId = this.config.voice ?? "21m00Tcm4TlvDq8ikWAM"; // Rachel default
    const res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
      {
        method: "POST",
        headers: {
          "xi-api-key": this.config.apiKey ?? "",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,
          model_id: "eleven_monolingual_v1",
          voice_settings: { stability: 0.5, similarity_boost: 0.75 },
        }),
      },
    );

    if (!res.ok) throw new Error(`ElevenLabs error: ${res.status}`);
    const arrayBuffer = await res.arrayBuffer();

    return {
      audioBuffer: Buffer.from(arrayBuffer),
      format: "mp3",
      duration: 0,
    };
  }
}
