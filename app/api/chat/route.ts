import { NextResponse } from "next/server";

export async function POST(req: Request) {

  try {

    const body = await req.json();

    const {
      message,
      history,
      language,
    } = body;

    // MULTI LANGUAGE SYSTEM PROMPT

    let systemPrompt = "";

    if (language === "Hindi") {

      systemPrompt =
        "आप एक कृषि विशेषज्ञ AI हैं। केवल हिंदी में उत्तर दें।";

    } else if (
      language === "Kannada"
    ) {

      systemPrompt =
        "ನೀವು ಕೃಷಿ ತಜ್ಞ AI ಆಗಿದ್ದೀರಿ. ಕನ್ನಡದಲ್ಲಿ ಮಾತ್ರ ಉತ್ತರಿಸಿ.";

    } else {

      systemPrompt =
        "You are an agriculture expert AI assistant. Reply only in English.";
    }

    // FULL CHAT MEMORY

    const messages = [

      {
        role: "system",
        content: systemPrompt,
      },

      // PREVIOUS CHAT HISTORY

      ...history.map(
        (msg: any) => ({
          role:
            msg.role ===
            "assistant"
              ? "assistant"
              : "user",

          content: msg.text,
        })
      ),

      // CURRENT MESSAGE

      {
        role: "user",
        content: message,
      },
    ];

    // OPENROUTER API

    const response =
      await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",

          headers: {

            Authorization:
              `Bearer ${process.env.OPENROUTER_API_KEY}`,

            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({

            model:
              "openai/gpt-3.5-turbo",

            messages,
          }),
        }
      );

    const data =
      await response.json();

    console.log(data);

    const reply =
      data?.choices?.[0]
        ?.message?.content ||
      "No response";

    return NextResponse.json({
      reply,
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json({
      reply:
        "Chatbot error occurred",
    });
  }
}