

import { NextResponse } from "next/server";

export async function GET() {
  const query = `
    [out:json][timeout:15];
    (
      node["name"]["leisure"~"sports_centre|water_park|amusement_arcade|bowling_alley"](5.0,99.5,6.7,101.0);
      way["name"]["leisure"~"sports_centre|water_park|amusement_arcade|bowling_alley"](5.0,99.5,6.7,101.0);

      node["name"]["tourism"~"theme_park|attraction|museum|zoo|aquarium"](5.0,99.5,6.7,101.0);
      way["name"]["tourism"~"theme_park|attraction|museum|zoo|aquarium"](5.0,99.5,6.7,101.0);

      node["name"]["amenity"~"cinema|arts_centre|theatre|nightclub"](5.0,99.5,6.7,101.0);
      way["name"]["amenity"~"cinema|arts_centre|theatre|nightclub"](5.0,99.5,6.7,101.0);
    );
    out center tags;
  `;

  try {
    const response = await fetch(
      "https://overpass.kumi.systems/api/interpreter",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "data=" + encodeURIComponent(query),
        signal: AbortSignal.timeout(12000),
        cache: "no-store"
      }
    );

    if (!response.ok) {
      throw new Error(`Overpass returned status ${response.status}`);
    }

    const data = await response.json();

    const places = data.elements.map((place: any) => ({
      id: `${place.type}-${place.id}`,
      name: place.tags?.name || "Unknown place",
      category:
        place.tags?.leisure ||
        place.tags?.tourism ||
        place.tags?.amenity ||
        "Entertainment",
      latitude: place.lat ?? place.center?.lat,
      longitude: place.lon ?? place.center?.lon,
      address: [
        place.tags?.["addr:street"],
        place.tags?.["addr:city"],
        place.tags?.["addr:state"]
      ].filter(Boolean).join(", "),
      website: place.tags?.website || null
    }));

    return NextResponse.json({ places });

  } catch (error) {
    console.error("LeisureLink places error:", error);

    return NextResponse.json(
      {
        error: "Unable to load entertainment places.",
        details: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
}
