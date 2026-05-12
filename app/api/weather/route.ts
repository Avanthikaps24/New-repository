import { NextResponse } from "next/server";

export async function GET() {

  try {

    const city = "Bangalore";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`
    );

    const data = await response.json();

    console.log(data);

    if (!data.main) {

      return NextResponse.json({
        temp: 28,
        humidity: 60,
        weather: "Cloudy",
        wind: 5,
      });

    }

    return NextResponse.json({
      temp: data.main.temp,
      humidity: data.main.humidity,
      weather: data.weather[0].main,
      wind: data.wind.speed,
    });

  } catch (error) {

    console.error(error);

    return NextResponse.json({
      temp: 28,
      humidity: 60,
      weather: "Cloudy",
      wind: 5,
    });
  }
}