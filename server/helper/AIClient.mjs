import AIConfig from './config.mjs';
import { GoogleGenAI } from "@google/genai";

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({apiKey: AIConfig.GEMINI_API_KEY});
export default ai;