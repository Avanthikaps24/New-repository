import { GoogleGenerativeAI } from "@google/generative-ai";

import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

export async function POST(req: Request) {

  try {

    const formData =
      await req.formData();

    const file =
      formData.get("image") as File;

    // NO IMAGE

    if (!file) {

      return NextResponse.json(
        {
          success: false,
          error:
            "No image uploaded",
        },
        { status: 400 }
      );
    }

    // BUFFER

    const bytes =
      await file.arrayBuffer();

    const buffer =
      Buffer.from(bytes);

    // MODEL

    const model =
      genAI.getGenerativeModel({
        model:
          "gemini-1.5-flash",
      });

    // IMAGE

    const imagePart = {
      inlineData: {

        data:
          buffer.toString(
            "base64"
          ),

        mimeType:
          file.type,
      },
    };

    // PROMPT

    const prompt = `
You are an agriculture AI expert.

Analyze ONLY the uploaded plant image.

IMPORTANT RULES:

1. If image is unclear or not a plant:
Return ONLY:
ERROR

2. If disease cannot be identified confidently:
Return ONLY:
ERROR

3. DO NOT guess diseases.

4. DO NOT generate fake severity.

5. Respond STRICTLY in this exact format:

Disease: <name>

Severity: <Low/Medium/High>

Symptoms: <symptoms>

Solution: <solution>

Organic Treatment: <organic treatment>
`;

    // GEMINI REQUEST

    const result =
      await model.generateContent([
        prompt,
        imagePart,
      ]);

    const response =
      await result.response;

    const text =
      response.text();

    console.log(text);

    // FAILED ANALYSIS

    if (
      !text ||
      text.includes("ERROR")
    ) {

      return NextResponse.json(
        {
          success: false,
          error:
            "Unable to analyze image properly",
        },
        { status: 400 }
      );
    }

    // EXTRACT VALUES

    const disease =
      text.match(
        /Disease:\s*(.*)/i
      )?.[1] || "";

    const severity =
      text.match(
        /Severity:\s*(.*)/i
      )?.[1] || "";

    const symptoms =
      text.match(
        /Symptoms:\s*(.*)/i
      )?.[1] || "";

    const solution =
      text.match(
        /Solution:\s*(.*)/i
      )?.[1] || "";

    const organic =
      text.match(
        /Organic Treatment:\s*(.*)/i
      )?.[1] || "";

    // VALIDATION

    if (
      !disease ||
      !severity
    ) {

      return NextResponse.json(
        {
          success: false,
          error:
            "Analysis incomplete",
        },
        { status: 400 }
      );
    }

    // SUCCESS

    return NextResponse.json({

      success: true,

      disease,

      severity,

      symptoms,

      solution,

      organic,
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        success: false,
        error:
          "Gemini image processing failed",
      },
      { status: 500 }
    );
  }
}