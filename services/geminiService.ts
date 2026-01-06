
import { GoogleGenAI } from "@google/genai";
import { SchemaResult } from "../types";

const API_KEY = process.env.API_KEY || "";

export const convertSchemaToJSON = async (schemaText: string): Promise<SchemaResult> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Act as a senior SEO engineer. Convert the following input into a high-quality, valid JSON-LD schema for SEO.
    The input might be a plain text description, a SQL table, or an existing partial schema.
    
    You must return a JSON object with the following structure:
    {
      "json": { ... valid JSON-LD structure ... },
      "description": "Short string explaining SEO impact",
      "metadata": {
        "schemaType": "e.g. Article",
        "nodeCount": number,
        "depth": number
      }
    }
    
    Requirements:
    1. Produce a valid JSON-LD structure (e.g., using @context: "https://schema.org").
    2. Choose the most appropriate Schema.org type (Article, Product, Organization, LocalBusiness, FAQPage, etc.).
    3. Ensure all essential SEO fields are included (e.g., name, description, image, author, datePublished).
    
    INPUT:
    ${schemaText}`,
    config: {
      responseMimeType: "application/json",
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  try {
    return JSON.parse(text) as SchemaResult;
  } catch (e) {
    console.error("Failed to parse AI response:", text);
    throw new Error("The AI returned an invalid JSON format. Please try again.");
  }
};

export const generateSampleData = async (jsonStructure: any): Promise<any> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Based on this SEO JSON-LD structure, generate a more detailed, realistic example with rich content for SEO testing.
    Return ONLY the final JSON-LD object.
    
    STRUCTURE:
    ${JSON.stringify(jsonStructure, null, 2)}`,
    config: {
      responseMimeType: "application/json"
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text);
};
