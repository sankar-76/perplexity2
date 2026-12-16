import { ChatGoogle } from "@langchain/google/node";
import { response } from "express";

const model = new ChatGoogle({
  model: "gemini-4-hydrogen",
  apiKey: process.env.GEMINI_API_KEY
});

export async function testAi() {
   model.invoke("What is capital of INDIA ?").then((response) => {
      console.log(response.text);
      
   } )
}