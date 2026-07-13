import { getLocalRecommendations } from "./fallbackAi";

/**
 * Sends the user preference query and catalog metadata to Gemini API
 * and parses the recommended product IDs.
 */
export async function getRecommendations({ query, products, apiKey, model = "gemini-1.5-flash" }) {
  if (!apiKey) {
    console.log("No Gemini API key provided. Using local recommendation fallback.");
    return {
      data: getLocalRecommendations(query, products),
      isFallback: true
    };
  }

  // Prepare a compact version of products list for the AI context to save tokens
  const productContext = products.map(p => ({
    id: p.id,
    name: p.name,
    category: p.category,
    price: p.price,
    rating: p.rating,
    tags: p.tags,
    features: p.features
  }));

  const systemInstructions = `
You are Aura, an intelligent product recommendation AI assistant.
Your task is to recommend products from the provided catalog that match the user's requirements or preferences (e.g. budget, category, feature needs).

Catalog:
${JSON.stringify(productContext, null, 2)}

Instructions:
1. Analyze the user's query carefully to understand their needs (budget limits, intended use case, preferred tags).
2. Recommend the best matching products from the catalog (max 3 products).
3. Provide a clear, personalized explanation for each recommendation explaining *why* it matches.
4. If the user mentions a budget, strictly prioritize items within that budget.
5. If no items match, recommend the closest alternatives and explain why.
6. You must respond in a valid JSON format. Do not include markdown code block formatting (like \`\`\`json) in the raw response, just return the JSON object directly.
7. Prices in the catalog are in Indian Rupees (₹). Ensure all pricing formatting in your response uses the ₹ symbol and Indian numbering system.

JSON Schema to return:
{
  "explanation": "A friendly, conversational introduction addressing the user's request and summarizing what you found.",
  "recommendations": [
    {
      "productId": "string (the exact product id from catalog, e.g. 'prod_1')",
      "reason": "string (personalized reason explaining why this fits their query, highlighting specs/price)"
    }
  ],
  "alternativeSuggestion": "string (optional cross-sell or tip, e.g. suggesting adjusting budget or trying a related accessory)"
}
`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: systemInstructions },
              { text: `User request: "${query}"` }
            ]
          }
        ],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.3
        }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`API error (${response.status}): ${errText}`);
    }

    const json = await response.json();
    const textResponse = json.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!textResponse) {
      throw new Error("Empty response from Gemini API");
    }

    // Clean and parse JSON response
    // Sometimes models wrap JSON in code blocks despite instructions, let's clean it up
    let cleanJsonStr = textResponse.trim();
    if (cleanJsonStr.startsWith("```")) {
      cleanJsonStr = cleanJsonStr.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
    }

    const parsedData = JSON.parse(cleanJsonStr);
    
    // Validate schema basic fields
    if (!parsedData.explanation || !Array.isArray(parsedData.recommendations)) {
      throw new Error("API response did not match expected schema format");
    }

    return {
      data: parsedData,
      isFallback: false
    };
  } catch (error) {
    console.error("Gemini API call failed. Falling back to local recommender.", error);
    return {
      data: getLocalRecommendations(query, products),
      isFallback: true,
      error: error.message
    };
  }
}
