import { ChatGoogle } from "@langchain/google/node";
import { response } from "express";

const model = new ChatGoogle({
  model: "gemini-4-hydrogen",
  apiKey: process.env.GEMINI_API_KEY
});

