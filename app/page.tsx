"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

export default function Home() {

  const [language, setLanguage] =
    useState("English");

  const [preview, setPreview] =
    useState<string | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [result, setResult] =
    useState<any>(null);

  const [weather, setWeather] =
    useState<any>({
      city: "Bangalore",
      temp: "--",
      humidity: "--",
      weather: "--",
      wind: "--",
    });

  const [weatherReport, setWeatherReport] =
    useState<any>(null);

  const [message, setMessage] =
    useState("");

  const [chatHistory, setChatHistory] =
    useState<any[]>([]);

  const [listening, setListening] =
    useState(false);

  const recognitionRef =
    useRef<any>(null);

  const translations: any = {

    English: {
      title: "🌾 AgroGuard",
      subtitle:
        "AI Powered Smart Agriculture Platform",
      upload:
        "Upload Plant Image",
      choose:
        "Choose Image",
      analyzing:
        "Analyzing Image...",
      temp: "Temperature",
      humidity: "Humidity",
      weather: "Weather",
      wind: "Wind",
      assistant:
        "AI Farming Assistant",
      ask: "Ask AI",
      voice: "Voice",
      listening:
        "Listening...",
      placeholder:
        "Ask farming questions...",
      severity:
        "Severity Meter",
      processingError:
        "Error processing image",
    },

    Hindi: {
      title: "🌾 एग्रोगार्ड",
      subtitle:
        "AI आधारित स्मार्ट कृषि प्लेटफॉर्म",
      upload:
        "फसल चित्र अपलोड करें",
      choose:
        "चित्र चुनें",
      analyzing:
        "विश्लेषण हो रहा है...",
      temp: "तापमान",
      humidity: "नमी",
      weather: "मौसम",
      wind: "हवा",
      assistant:
        "AI किसान सहायक",
      ask: "पूछें",
      voice: "आवाज़",
      listening:
        "सुन रहा है...",
      placeholder:
        "खेती प्रश्न पूछें...",
      severity:
        "गंभीरता स्तर",
      processingError:
        "चित्र विश्लेषण त्रुटि",
    },

    Kannada: {
      title: "🌾 ಅಗ್ರೋಗಾರ್ಡ್",
      subtitle:
        "AI ಆಧಾರಿತ ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ವೇದಿಕೆ",
      upload:
        "ಬೆಳೆ ಚಿತ್ರ ಅಪ್ಲೋಡ್ ಮಾಡಿ",
      choose:
        "ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ",
      analyzing:
        "ವಿಶ್ಲೇಷಣೆ ನಡೆಯುತ್ತಿದೆ...",
      temp: "ತಾಪಮಾನ",
      humidity: "ಆರ್ದ್ರತೆ",
      weather: "ಹವಾಮಾನ",
      wind: "ಗಾಳಿ",
      assistant:
        "AI ರೈತ ಸಹಾಯಕ",
      ask: "ಕೇಳಿ",
      voice: "ಧ್ವನಿ",
      listening:
        "ಕೇಳುತ್ತಿದೆ...",
      placeholder:
        "ಕೃಷಿ ಪ್ರಶ್ನೆ ಕೇಳಿ...",
      severity:
        "ತೀವ್ರತೆ ಮಟ್ಟ",
      processingError:
        "ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆ ದೋಷ",
    },
  };

  const t =
    translations[language];

  // WEATHER

  useEffect(() => {

    const fetchWeather =
      async () => {

        try {

          const response =
            await fetch(
              "/api/weather?city=Bangalore"
            );

          const data =
            await response.json();

          setWeather({
            city: "Bangalore",
            temp: Number(data.temp),
            humidity:
              Number(
                data.humidity
              ),
            weather:
              data.weather,
            wind: data.wind,
          });

        } catch {

          setWeather({
            city: "Bangalore",
            temp: "--",
            humidity: "--",
            weather: "--",
            wind: "--",
          });
        }
      };

    fetchWeather();

    const interval =
      setInterval(
        fetchWeather,
        600000
      );

    return () =>
      clearInterval(interval);

  }, []);

  // WEATHER DISEASE FORECAST

  useEffect(() => {

    if (
      !weather ||
      weather.temp === "--"
    ) return;

    const humidity =
      Number(weather.humidity);

    const temp =
      Number(weather.temp);

    const condition =
      weather.weather
        ?.toLowerCase() || "";

    let risk = "Low";

    let diseases: string[] = [];

    let crops: string[] = [];

    let prevention = "";

    if (
      humidity >= 80 &&
      temp >= 20 &&
      temp <= 30 &&
      (
        condition.includes("rain") ||
        condition.includes("cloud") ||
        condition.includes("drizzle")
      )
    ) {

      risk = "High";

      diseases = [
        "Blast Disease",
        "Powdery Mildew",
        "Leaf Rust",
        "Fruit Rot",
        "Root Rot",
      ];

      crops = [
        "Rice",
        "Maize",
        "Coffee",
        "Ginger",
        "Tomato",
        "Arecanut",
      ];

      prevention =
        "High humidity strongly supports fungal diseases. Improve drainage, avoid overwatering, and spray preventive fungicides.";
    }

    else if (
      humidity >= 60
    ) {

      risk = "Medium";

      diseases = [
        "Leaf Spot",
        "Wilt Disease",
        "Grey Leaf Spot",
      ];

      crops = [
        "Cotton",
        "Sugarcane",
        "Beans",
        "Vegetables",
      ];

      prevention =
        "Moderate moisture may increase disease spread. Monitor crops daily.";
    }

    else {

      risk = "Low";

      diseases = [
        "Minimal disease activity",
      ];

      crops = [
        "Most crops currently safe",
      ];

      prevention =
        "Current climate is relatively stable for crops.";
    }

    setWeatherReport({
      risk,
      diseases,
      crops,
      prevention,
    });

  }, [weather]);

  // VOICE TO TEXT

  const startListening =
    () => {

      const SpeechRecognition =
        (window as any)
          .SpeechRecognition ||
        (window as any)
          .webkitSpeechRecognition;

      if (!SpeechRecognition) {

        alert(
          "Voice recognition not supported"
        );

        return;
      }

      const recognition =
        new SpeechRecognition();

      recognition.lang =
        language === "Hindi"
          ? "hi-IN"
          : language ===
            "Kannada"
          ? "kn-IN"
          : "en-US";

      recognition.onstart =
        () => {
          setListening(true);
        };

      recognition.onend =
        () => {
          setListening(false);
        };

      recognition.onresult =
        (event: any) => {

          const transcript =
            event.results[0][0]
              .transcript;

          setMessage(transcript);
        };

      recognition.start();

      recognitionRef.current =
        recognition;
    };

  // IMAGE ANALYSIS

  const handleUpload =
    async (
      e: React.ChangeEvent<HTMLInputElement>
    ) => {

      const file =
        e.target.files?.[0];

      if (!file) return;

      setPreview(
        URL.createObjectURL(file)
      );

      setLoading(true);

      setResult(null);

      try {

        const formData =
          new FormData();

        formData.append(
          "image",
          file
        );

        const response =
          await fetch(
            "/api/analyze",
            {
              method: "POST",
              body: formData,
            }
          );

        const data =
          await response.json();

        if (!data.success) {

          alert(
            t.processingError
          );

          return;
        }

        setResult(data);

      } catch {

        alert(
          t.processingError
        );

      } finally {

        setLoading(false);
      }
    };

  // CHATBOT

  const sendMessage =
    async () => {

      if (!message.trim())
        return;

      const userMessage = {
        role: "user",
        text: message,
      };

      setChatHistory(
        (prev) => [
          ...prev,
          userMessage,
        ]
      );

      const currentMessage =
        message;

      setMessage("");

      try {

        const response =
          await fetch(
            "/api/chat",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body:
                JSON.stringify({
                  message:
                    currentMessage,
                  history:
                    chatHistory,
                  language,
                }),
            }
          );

        const data =
          await response.json();

        setChatHistory(
          (prev) => [
            ...prev,
            {
              role:
                "assistant",
              text:
                data.reply ||
                "No response",
            },
          ]
        );

      } catch {

        setChatHistory(
          (prev) => [
            ...prev,
            {
              role:
                "assistant",
              text:
                "Chatbot Error",
            },
          ]
        );
      }
    };

  const severityWidth =
    result?.severity ===
    "High"
      ? "90%"
      : result?.severity ===
        "Medium"
      ? "60%"
      : result?.severity ===
        "Low"
      ? "30%"
      : "0%";

  return (

    <main className="min-h-screen bg-[#07131f] text-white p-6">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="bg-gradient-to-r from-cyan-500/10 via-emerald-500/10 to-blue-500/10 border border-white/10 rounded-[40px] p-8 backdrop-blur-xl mb-8 shadow-2xl">

          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">

            <div>

              <h1 className="text-6xl font-black bg-gradient-to-r from-green-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
                {t.title}
              </h1>

              <p className="text-slate-300 text-xl mt-3">
                {t.subtitle}
              </p>

            </div>

            <div className="flex gap-4 flex-wrap items-center">

              <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4">
                📍 Bangalore
              </div>

              <select
                value={language}
                onChange={(e) =>
                  setLanguage(
                    e.target.value
                  )
                }
                className="bg-[#0f172a] border border-white/10 rounded-2xl px-5 py-4"
              >
                <option>
                  English
                </option>
                <option>
                  Hindi
                </option>
                <option>
                  Kannada
                </option>
              </select>

            </div>

          </div>

        </div>

        {/* WEATHER */}

        <div className="grid md:grid-cols-4 gap-6 mb-10">

          {[
            {
              title:
                t.temp,
              value:
                `${weather.temp}°`,
              icon: "🌡️",
            },
            {
              title:
                t.humidity,
              value:
                `${weather.humidity}%`,
              icon: "💧",
            },
            {
              title:
                t.weather,
              value:
                weather.weather,
              icon: "☁️",
            },
            {
              title:
                t.wind,
              value:
                weather.wind,
              icon: "🌬️",
            },
          ].map(
            (
              item,
              index
            ) => (

              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-[32px] p-6 backdrop-blur-xl hover:scale-[1.02] transition-all duration-300"
              >

                <h2 className="text-cyan-300 text-xl font-bold">
                  {item.icon} {item.title}
                </h2>

                <p className="text-5xl font-black mt-5">
                  {item.value}
                </p>

              </div>
            )
          )}

        </div>

        {/* WEATHER FORECAST */}

        {weatherReport && (

          <div className="bg-white/5 border border-white/10 rounded-[36px] p-8 mb-10 backdrop-blur-xl">

            <h2 className="text-4xl font-black text-cyan-300 mb-8">
              🌦️ Weather Disease Forecast
            </h2>

            <div className="mb-8">

              <h3 className="text-2xl font-bold mb-4">
                Current Risk Level
              </h3>

              <div className={`inline-block px-8 py-4 rounded-2xl text-2xl font-black ${
                weatherReport.risk === "High"
                  ? "bg-red-500"
                  : weatherReport.risk === "Medium"
                  ? "bg-yellow-500"
                  : "bg-green-500"
              }`}>

                {weatherReport.risk}

              </div>

            </div>

          </div>

        )}

        {/* MAIN GRID */}

        <div className="grid lg:grid-cols-2 gap-8">

          {/* IMAGE ANALYSIS */}

          <div className="bg-white/5 border border-white/10 rounded-[36px] p-8 backdrop-blur-xl">

            <h2 className="text-4xl font-black text-cyan-300 mb-8">
              🌿 {t.upload}
            </h2>

            <label className="w-full h-72 rounded-[32px] bg-gradient-to-br from-emerald-500 via-cyan-500 to-blue-600 flex items-center justify-center cursor-pointer hover:scale-[1.02] transition-all duration-300">

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleUpload}
              />

              <h2 className="text-4xl font-black">
                {t.choose}
              </h2>

            </label>

            {preview && (
              <img
                src={preview}
                alt="preview"
                className="w-full h-80 object-cover rounded-[32px] mt-8"
              />
            )}

          </div>

          {/* ANALYSIS RESULT */}

          <div className="space-y-8">

            <div className="bg-white/5 border border-white/10 rounded-[36px] p-8 backdrop-blur-xl">

              <h2 className="text-4xl font-black text-cyan-300 mb-8">
                🤖 AI Analysis
              </h2>

              {loading && (
                <p className="text-2xl animate-pulse">
                  {t.analyzing}
                </p>
              )}

              {!loading && !result && (
                <p className="text-slate-300 text-lg">
                  Upload plant image for analysis.
                </p>
              )}

              {result && (

                <div className="space-y-5">

                  {[
                    {
                      label:
                        "Disease",
                      value:
                        result.disease,
                    },
                    {
                      label:
                        "Severity",
                      value:
                        result.severity,
                    },
                    {
                      label:
                        "Symptoms",
                      value:
                        result.symptoms,
                    },
                    {
                      label:
                        "Solution",
                      value:
                        result.solution,
                    },
                    {
                      label:
                        "Organic Treatment",
                      value:
                        result.organic,
                    },
                  ].map(
                    (
                      item,
                      index
                    ) => (

                      <div
                        key={index}
                        className="bg-white/5 border border-white/10 rounded-2xl p-5"
                      >
                        <strong className="text-cyan-200">
                          {item.label}:
                        </strong>{" "}
                        {item.value}
                      </div>
                    )
                  )}

                </div>
              )}

            </div>

            {/* SEVERITY */}

            {result && (

              <div className="bg-white/5 border border-white/10 rounded-[36px] p-8 backdrop-blur-xl">

                <h2 className="text-3xl font-black text-cyan-300 mb-6">
                  📊 {t.severity}
                </h2>

                <div className="bg-black/30 rounded-full h-8 overflow-hidden">

                  <div
                    className={`h-8 rounded-full transition-all duration-700 ${
                      result.severity === "High"
                        ? "bg-red-500"
                        : result.severity === "Medium"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                    }`}
                    style={{
                      width:
                        severityWidth,
                    }}
                  />

                </div>

              </div>
            )}

          </div>

        </div>

        {/* CHATBOT */}

        <div className="bg-white/5 border border-white/10 rounded-[36px] p-8 mt-10 backdrop-blur-xl">

          <h2 className="text-4xl font-black text-cyan-300 mb-8">
            🚜 {t.assistant}
          </h2>

          <div className="flex flex-col md:flex-row gap-5">

            <input
              type="text"
              value={message}
              onChange={(e) =>
                setMessage(
                  e.target.value
                )
              }
              placeholder={
                t.placeholder
              }
              className="flex-1 bg-[#0f172a] border border-white/10 rounded-2xl px-6 py-5 text-white"
            />

            <button
              onClick={
                startListening
              }
              className={`px-6 py-5 rounded-2xl font-black ${
                listening
                  ? "bg-red-500 animate-pulse"
                  : "bg-purple-600"
              }`}
            >
              {listening
                ? `🎙️ ${t.listening}`
                : `🎤 ${t.voice}`}
            </button>

            <button
              onClick={sendMessage}
              className="bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-600 px-10 py-5 rounded-2xl font-black"
            >
              {t.ask}
            </button>

          </div>

          {/* CONTINUOUS CHAT */}

          <div className="space-y-4 mt-8 max-h-[450px] overflow-y-auto">

            {chatHistory.map(
              (
                chat,
                index
              ) => (

                <div
                  key={index}
                  className={`p-5 rounded-2xl whitespace-pre-wrap ${
                    chat.role ===
                    "user"
                      ? "bg-gradient-to-r from-emerald-500 to-cyan-600 ml-10"
                      : "bg-[#0f172a] border border-white/10 mr-10"
                  }`}
                >
                  {chat.text}
                </div>
              )
            )}

          </div>

        </div>

      </div>

    </main>
  );
}