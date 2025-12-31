import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateStlFromImage = async (base64Data: string, mimeType: string): Promise<string> => {
  const model = 'gemini-3-flash-preview';

  const imagePart = {
    inlineData: {
      mimeType,
      data: base64Data,
    },
  };

  const textPart = {
    text: `Analyze the provided blueprint image. The image contains a technical drawing of an object. Identify all dimensions, features (like holes, extrusions, fillets), and the overall geometry.
Your output must be ONLY the text content of a valid ASCII STL file that represents this 3D object.
Do not include any other text, explanation, or markdown formatting like \`\`\`stl or \`\`\`.
The STL file must start with "solid blueprint_model" and end with "endsolid blueprint_model".
Interpret the dimensions from the drawing as being in millimeters.
If a view is not provided (e.g., a side view or top view), make a reasonable assumption based on standard engineering principles.
Generate the facets (triangles) required to accurately represent the object's shape.`
  };

  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: { parts: [imagePart, textPart] },
    });
    
    if (response.text) {
        return response.text;
    } else {
        throw new Error("API returned an empty response.");
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate STL from image via Gemini API.");
  }
};
