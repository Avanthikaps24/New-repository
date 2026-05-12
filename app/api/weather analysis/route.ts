import { NextResponse } from "next/server";

export async function POST(req: Request) {

  try {

    const body =
      await req.json();

    const {
      temp,
      humidity,
      weather,
      wind,
    } = body;

    const prompt = `
You are an agriculture weather expert AI.

Analyze these Bangalore weather conditions.

Temperature: ${temp}°C
Humidity: ${humidity}%
Weather: ${weather}
Wind Speed: ${wind} km/h

Predict:

1. Disease Risk Level
2. Possible Plant Diseases
3. Affected Crops
4. Prevention Tips

Return ONLY valid JSON:

{
  "risk": "",
  "diseases": [],
  "crops": [],
  "prevention": ""
}
`;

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

          body:
            JSON.stringify({

              model:
                "openai/gpt-3.5-turbo",

              messages: [

                {
                  role: "user",
                  content:
                    prompt,
                },
              ],
            }),
        }
      );

    const data =
      await response.json();

    const text =
      data.choices?.[0]
        ?.message
        ?.content;

    const parsed =
      JSON.parse(text);

    return NextResponse.json(
      parsed
    );

  } catch (error) {

    console.log(error);

    return NextResponse.json({

      risk: "Unknown",

      diseases: [
        "Unable to analyze",
      ],

      crops: [
        "Unknown",
      ],

      prevention:
        "Weather AI analysis failed.",
    });
  }
}