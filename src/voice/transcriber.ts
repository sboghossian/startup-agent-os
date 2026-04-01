import { logger } from "../core/logger.js";

/**
 * Voice transcription interface.
 * Pluggable — supports Whisper API, Deepgram, or local whisper.cpp.
 */
export interface TranscriberConfig {
  provider: "whisper-api" | "deepgram" | "local";
  apiKey?: string;
  model?: string;
  language?: string;
}

export interface TranscriptionResult {
  text: string;
  duration: number;
  confidence: number;
  segments?: Array<{ start: number; end: number; text: string }>;
}

export class Transcriber {
  private config: TranscriberConfig;

  constructor(config: TranscriberConfig) {
    this.config = config;
  }

  async transcribe(audioBuffer: Buffer): Promise<TranscriptionResult> {
    logger.info(
      { provider: this.config.provider, bytes: audioBuffer.length },
      "Transcribing audio",
    );

    switch (this.config.provider) {
      case "whisper-api":
        return this.transcribeWhisperApi(audioBuffer);
      case "deepgram":
        return this.transcribeDeepgram(audioBuffer);
      case "local":
        return this.transcribeLocal(audioBuffer);
    }
  }

  private async transcribeWhisperApi(
    audioBuffer: Buffer,
  ): Promise<TranscriptionResult> {
    const formData = new FormData();
    formData.append(
      "file",
      new Blob([new Uint8Array(audioBuffer)], { type: "audio/wav" }),
      "audio.wav",
    );
    formData.append("model", this.config.model ?? "whisper-1");
    if (this.config.language) formData.append("language", this.config.language);
    formData.append("response_format", "verbose_json");

    const res = await fetch("https://api.openai.com/v1/audio/transcriptions", {
      method: "POST",
      headers: { Authorization: `Bearer ${this.config.apiKey}` },
      body: formData,
    });

    if (!res.ok) throw new Error(`Whisper API error: ${res.status}`);
    const data = (await res.json()) as {
      text: string;
      duration: number;
      segments?: Array<{ start: number; end: number; text: string }>;
    };

    return {
      text: data.text,
      duration: data.duration,
      confidence: 0.95, // Whisper doesn't return per-utterance confidence
      segments: data.segments,
    };
  }

  private async transcribeDeepgram(
    audioBuffer: Buffer,
  ): Promise<TranscriptionResult> {
    const res = await fetch(
      "https://api.deepgram.com/v1/listen?model=nova-2&smart_format=true",
      {
        method: "POST",
        headers: {
          Authorization: `Token ${this.config.apiKey}`,
          "Content-Type": "audio/wav",
        },
        body: new Uint8Array(audioBuffer),
      },
    );

    if (!res.ok) throw new Error(`Deepgram error: ${res.status}`);
    const data = (await res.json()) as {
      results: {
        channels: Array<{
          alternatives: Array<{
            transcript: string;
            confidence: number;
            words: Array<{ start: number; end: number; word: string }>;
          }>;
        }>;
      };
      metadata: { duration: number };
    };

    const alt = data.results.channels[0]?.alternatives[0];
    return {
      text: alt?.transcript ?? "",
      duration: data.metadata.duration,
      confidence: alt?.confidence ?? 0,
    };
  }

  private async transcribeLocal(
    _audioBuffer: Buffer,
  ): Promise<TranscriptionResult> {
    // Placeholder for local whisper.cpp integration
    // In production, this would shell out to whisper.cpp binary
    throw new Error(
      "Local transcription not yet implemented. Use whisper-api or deepgram.",
    );
  }
}
