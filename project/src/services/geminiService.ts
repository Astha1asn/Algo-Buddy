// src/services/geminiService.ts
import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';

type Role = 'user' | 'model';
type Part = { text: string };
type HistoryTurn = { role: Role; parts: Part[] };

export type GenerateOptions = {
  language?: string; // e.g., "C++", "Python", "Java", "C", "JavaScript"
};

class GeminiService {
  private genAI: GoogleGenerativeAI;
  private modelId = 'gemini-1.5-flash';
  private preferredLanguage: string = 'C++';
  private history: HistoryTurn[] = [];

  constructor() {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
    if (!apiKey) {
      // Fail fast: don't silently use a bad key
      throw new Error(
        'Missing VITE_GEMINI_API_KEY. Add it to your .env (VITE_GEMINI_API_KEY=YOUR_KEY).'
      );
    }
    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  /**
   * Generate a response while preserving chat history (context).
   * Ensures a structured teaching format and correct language for code.
   */
  async generateResponse(message: string, opts?: GenerateOptions): Promise<string> {
    const language = (opts?.language || this.preferredLanguage || 'C++').trim();

    try {
      // Push the latest user message into history
      this.history.push({
        role: 'user',
        parts: [{ text: message }],
      });

      const model: GenerativeModel = this.genAI.getGenerativeModel({
        model: this.modelId,
        systemInstruction: this.buildSystemInstruction(language),
      });

      // Start a chat with the full history so the model remembers prior turns
      const chat = model.startChat({ history: this.history });

      const result = await chat.sendMessage(message);
      const response = await result.response;
      const text = response.text();

      // Append model reply to history
      this.history.push({
        role: 'model',
        parts: [{ text }],
      });

      return text;
    } catch (error) {
      throw this.normalizeError(error);
    }
  }

  /**
   * Set / update the preferred language for future code answers.
   * Example: "C++", "Python", "Java", "JavaScript", "C", "Go", "Rust", "Swift"
   */
  setPreferredLanguage(language: string) {
    if (language && typeof language === 'string') {
      this.preferredLanguage = language.trim();
    }
  }

  /**
   * Clear the in-memory history (use this on "New Chat").
   */
  clearHistory() {
    this.history = [];
  }

  /**
   * Optionally seed history from your Redux chat session if you want server-persisted context.
   * Each message should be plain text. Mark user turns with isUser=true.
   */
  seedHistoryFromMessages(messages: { text: string; isUser: boolean }[]) {
    this.history = messages.map((m) => ({
      role: m.isUser ? 'user' : 'model',
      parts: [{ text: m.text }],
    }));
  }

  /**
   * Simple keyword check to decide if the user likely expects code.
   */
  async checkIfCodeRequired(message: string): Promise<boolean> {
    const codeKeywords = [
      'code',
      'implement',
      'write',
      'program',
      'algorithm',
      'solution',
      'function',
      'method',
      'class',
      'pseudocode',
      'syntax',
      'solve',
      'competitive',
      'contest',
      'problem',
      'bug',
      'debug',
    ];
    const lower = message.toLowerCase();
    return codeKeywords.some((k) => lower.includes(k));
  }

  /**
   * Force a consistent, teaching-oriented, structured output.
   */
  private buildSystemInstruction(language: string): string {
    return `
You are an expert **DSA & Competitive Programming Instructor**.
Respond ONLY to questions about **Data Structures, Algorithms, Competitive Programming, or coding**.
If the user asks about anything else, briefly say you only handle DSA/coding topics and ask them to rephrase.

Always follow this format exactly:

### Explanation
- Give a clear, step-by-step reasoning in simple terms.
- Mention the approach, edge cases, and any optimizations.
- If there are multiple approaches, list the common ones and why you chose one.

### Code (${language})
\`\`\`${this.normalizeLanguageFence(language)}
// Provide clean, well-commented, production-quality code in ${language}.
// Keep variable names clear. Handle edge cases. Use standard library idioms for ${language}.
\`\`\`

### Complexity
- Time: O(...)
- Space: O(...)

Additional rules:
- If the user specifies a language, use that language for code. Otherwise default to ${language}.
- Prefer iterative solutions where applicable, but use recursion if it’s idiomatic or clearer.
- For competitive programming questions, be concise and efficient, but do not skip clarity.
- Never include extra sections outside the three required headings.
`.trim();
  }

  /**
   * Map casual language names to code-fence identifiers.
   */
  private normalizeLanguageFence(language: string): string {
    const l = language.toLowerCase();
    if (l.includes('c++')) return 'cpp';
    if (l === 'c') return 'c';
    if (l.includes('python') || l === 'py') return 'python';
    if (l.includes('java')) return 'java';
    if (l.includes('javascript') || l === 'js') return 'javascript';
    if (l.includes('typescript') || l === 'ts') return 'typescript';
    if (l.includes('go') || l === 'golang') return 'go';
    if (l.includes('rust')) return 'rust';
    if (l.includes('swift')) return 'swift';
    // sensible default that still gets syntax highlighting in many editors
    return 'txt';
  }

  /**
   * Turn SDK/HTTP errors into friendly messages for the UI.
   */
  private normalizeError(error: unknown): Error {
    console.error('Gemini error:', error);
    const fallback = new Error('Failed to generate response. Please try again.');

    if (error instanceof Error) {
      const msg = error.message.toLowerCase();
      if (msg.includes('api key') || msg.includes('apikey') || msg.includes('unauthorized')) {
        return new Error('Invalid API key. Please check your Gemini API key.');
      }
      if (msg.includes('quota') || msg.includes('rate') || msg.includes('429')) {
        return new Error('API quota/rate limit exceeded. Please try again later.');
      }
      if (msg.includes('blocked') || msg.includes('safety')) {
        return new Error('Content blocked by safety filters. Please rephrase your question.');
      }
      return new Error(error.message);
    }

    return fallback;
  }
}

export const geminiService = new GeminiService();
