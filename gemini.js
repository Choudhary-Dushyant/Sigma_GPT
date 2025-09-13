const api = "AIzaSyCgUi34MLpi3EuTPynQFRXp7iqPhrOgDcE";

import {
    GoogleGenerativeAI,
    HarmCategory, 
    HarmBlockThreshold,
} from "@google/generative-ai"

const genAI = new GoogleGenerativeAI(api);

const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
})

const generationConfig = {
    temperature: 0.7,
    topP: 0.9,
    topK: 40,
    maxOutputTokens: 8192,
    responseMimeType: "text/plain",
};

async function run(prompt) {
    try {
        const chatSession = model.startChat({
            generationConfig,
            history: [],
        });
        const result = await chatSession.sendMessage(prompt);
        console.log(result.response.text());
        return result.response.text();
    } catch (error) {
        console.error("Error:", error);
        alert("The AI model is overloaded. Please try again later.");
    }
}

export default run;
