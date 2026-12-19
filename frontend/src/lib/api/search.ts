type SearchResponse = {
  query: string;
  suggestions: string[];
};

export async function getSuggestions(
  query: string,
  signal?: AbortSignal,
): Promise<string[]> {
  const params = new URLSearchParams({
    q: query,
    limit: "6",
  });

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/search/suggestions?${params}`,
    { signal },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch suggestions");
  }

  const data: SearchResponse = await response.json();

  return data.suggestions;
}
