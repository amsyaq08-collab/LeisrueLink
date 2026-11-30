
import { NextResponse } from "next/server";

export async function GET() {
  const query = `
    [out:json][timeout:25];
    (
      node["name"]["leisure"~"sports_centre|water_park|amusement_arcade|bowling_alley"](5.0,99.5,6.7,101.0);
      way["name"]["leisure"~"sports_centre|water_park|amusement_arcade|bowling_alley"](5.0,99.5,6.7,101.0);
      relation["name"]["leisure"~"sports_centre|water_park|amusement_arcade|bowling_alley"](5.0,99.5,6.7,101.0);

      node["name"]["tourism"~"theme_park|attraction|museum|zoo|aquarium"](5.0,99.5,6.7,101.0);
      way["name"]["tourism"~"theme_park|attraction|museum|zoo|aquarium"](5.0,99.5,6.7,101.0);
      relation["name"]["tourism"~"theme_park|attraction|museum|zoo|aquarium"](5.0,99.5,6.7,101.0);

      node["name"]["amenity"~"cinema|arts_centre|theatre|nightclub"](5.0,99.5,6.7,101.0);
      way["name"]["amenity"~"cinema|arts_centre|theatre|nightclub"](5.0,99.5,6.7,101.0);
      relation["name"]["amenity"~"cinema|arts_centre|theatre|nightclub"](5.0,99.5,6.7,101.0);
    );
    out center tags;
  `;

  try {
    const response = await fetch(
      "https://overpass-api.de/api/interpreter",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "data=" + encodeURIComponent(query),
        next: { revalidate: 3600 }
      }
    );

    if (!response.ok) {
      throw new Error("OpenStreetMap service unavailable");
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
    return NextResponse.json(
      { error: "Unable to load entertainment places." },
      { status: 500 }
    );
  }
}
