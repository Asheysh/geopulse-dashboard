import { NextResponse } from "next/server"

// Map events with coordinates and risk levels


export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const region = searchParams.get("region") || "india"

    // Fetch news from your own API
    const res = await fetch("http://localhost:3000/api/news")
    const json = await res.json()

    let events = json.data.map((item: any) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      location: item.location,
      coordinates: item.coordinates,
      risk: item.risk,
      category: item.category,
      timestamp: item.timestamp
    }))

    // Region filtering (KEEP THIS LOGIC)
    if (region === "india") {
      events = events.filter((event: any) =>
        event.coordinates.lat >= 6 && event.coordinates.lat <= 36 &&
        event.coordinates.lng >= 68 && event.coordinates.lng <= 98
      )
    } else if (region === "south-asia") {
      events = events.filter((event: any) =>
        event.coordinates.lat >= 0 && event.coordinates.lat <= 40 &&
        event.coordinates.lng >= 60 && event.coordinates.lng <= 100
      )
    }

    return NextResponse.json({
      success: true,
      region,
      count: events.length,
      data: events
    })

  } catch (error) {
    console.error(error)
    return NextResponse.json({ success: false, error })
  }
}
