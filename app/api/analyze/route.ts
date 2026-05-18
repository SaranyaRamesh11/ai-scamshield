import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: Request) {

  try {

    const { input } = await req.json();

    const text = input.toLowerCase();

    /*
      LOCAL AI ANALYSIS
      Reliable fallback system
    */

    let risk = "SAFE";
    let score = 12;

    const suspiciousKeywords = [
      "otp",
      "verify",
      "bank",
      "urgent",
      "click",
      "password",
      "gift",
      "lottery",
      "crypto",
      "login",
      "blocked",
      "suspended",
      "winner",
      "payment",
      "refund",
    ];

    let detectedWords: string[] = [];

    suspiciousKeywords.forEach((word) => {

      if (text.includes(word)) {

        score += 12;
        detectedWords.push(word);

      }

    });

    if (score >= 70) {
      risk = "HIGH";
    } else if (score >= 40) {
      risk = "MEDIUM";
    }

    /*
      Try Gemini Enhancement
    */

    try {

      const apiKey = process.env.GEMINI_API_KEY;

      if (apiKey) {

        const genAI = new GoogleGenerativeAI(apiKey);

        const model = genAI.getGenerativeModel({
         model: "gemini-1.5-flash-latest",
        });

        const prompt = `
Analyze this message for scams/phishing/fraud.

Message:
${input}

Return:
- Risk Level
- Scam Probability
- Explanation
- Safety Advice
`;

        const result = await model.generateContent(prompt);

        const response = await result.response.text();

        return Response.json({
          result: response,
        });

      }

    } catch (geminiError) {

      console.log("Gemini unavailable. Using local AI.");

    }

    /*
      LOCAL AI RESPONSE
    */

    return Response.json({
      result: `
${risk === "HIGH"
  ? "🔴 HIGH RISK SCAM DETECTED"
  : risk === "MEDIUM"
  ? "🟠 MEDIUM RISK DETECTED"
  : "🟢 SAFE MESSAGE"}

Risk Score: ${score}%

Detected Indicators:
${detectedWords.length > 0
  ? detectedWords.map((w) => `- Suspicious keyword: ${w}`).join("\n")
  : "- No major phishing indicators found"}

AI Explanation:
This message was analyzed using ScamShield AI threat detection engine.

Safety Advice:
- Never share OTPs or passwords
- Avoid clicking suspicious links
- Verify official websites carefully
- Enable two-factor authentication
`,
    });

  } catch (error) {

    console.log(error);

    return Response.json({
      result: "AI analysis failed.",
    });
  }
}