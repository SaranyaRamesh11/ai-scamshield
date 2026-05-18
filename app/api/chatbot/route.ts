import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: Request) {

  try {

    const apiKey = process.env.GEMINI_API_KEY;

    const { message } = await req.json();

    /*
      Fallback responses if Gemini fails
    */

    const lower = message.toLowerCase();

    let fallbackReply =
      "Stay cautious online. Avoid clicking suspicious links or sharing personal information.";

    if (
      lower.includes("otp") ||
      lower.includes("bank")
    ) {

      fallbackReply =
        "Never share OTPs, passwords, or banking credentials with anyone. Banks never ask for sensitive information through calls or messages.";

    } else if (
      lower.includes("telegram") ||
      lower.includes("job")
    ) {

      fallbackReply =
        "Many fake job scams operate through Telegram and WhatsApp. Verify recruiters carefully and avoid paying registration fees.";

    } else if (
      lower.includes("link") ||
      lower.includes("url")
    ) {

      fallbackReply =
        "Check URLs carefully for spelling mistakes, suspicious domains, or fake login pages before entering credentials.";

    }

    /*
      Gemini AI Enhancement
    */

    if (apiKey) {

      try {

        const genAI = new GoogleGenerativeAI(apiKey);

        const model = genAI.getGenerativeModel({
          model: "gemini-1.5-flash-latest",
        });

        const prompt = `
You are AI ScamShield Assistant,
an expert cybersecurity AI chatbot.

Answer professionally and briefly.

User Question:
${message}
`;

        const result = await model.generateContent(prompt);

        const response = await result.response.text();

        return Response.json({
          reply: response,
        });

      } catch (error) {

        console.log("Gemini quota exceeded.");

      }

    }

    return Response.json({
      reply: fallbackReply,
    });

  } catch (error) {

    console.log(error);

    return Response.json({
      reply:
        "AI assistant temporarily unavailable. Please try again later.",
    });
  }
}