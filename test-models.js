/* eslint-disable no-undef */
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    // We will just try to print the available models directly if possible, 
    // but the SDK doesn't have a simple "list" command exposed easily in all versions.
    // Instead, let's try the specific versioned name that always works.
    console.log("Checking connection...");
    const result = await model.generateContent("Hello");
    console.log("Success! The model replied:", result.response.text());
  } catch (error) {
    console.log("--------------------------------DATE--------------------------------");
    console.error("Error details:", error.message);
    console.log("--------------------------------------------------------------------");
  }
}

listModels();