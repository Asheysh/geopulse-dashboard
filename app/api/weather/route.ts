import { NextResponse } from "next/server"

export async function GET() {
  try {
    const cities = ["Delhi", "Mumbai", "Bangalore", "Tokyo", "Beijing"]

    const results = await Promise.all(
      cities.map(async (city) => {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.WEATHER_API_KEY}`
        )

        const data = await res.json()

        return {
          city,
          temp: data.main.temp,
          humidity: data.main.humidity,
          weather: data.weather[0].main
        }
      })
    )

    return NextResponse.json({
      success: true,
      data: results
    })

  } catch (error) {
    return NextResponse.json({ success: false, error })
  }
}