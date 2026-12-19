"use client";

import { getSuggestions } from "@/src/lib/api/search";
import { useState } from "react";

export function SearchBox() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);

  async function handleChange(value: string) {
    setQuery(value);

    if (!value.trim()) {
      setSuggestions([]);
      return;
    }

    try {
      const results = await getSuggestions(value);
      setSuggestions(results);
    } catch {
      setSuggestions([]);
    }
  }

  function handleSelect(value: string) {
    setQuery(value);
    setSuggestions([]);
  }

  return (
    <div className="relative w-full max-w-xl">
      <input
        type="search"
        aria-label="Search"
        value={query}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Search anything..."
        autoComplete="off"
        className="w-full rounded-full border px-6 py-4 outline-none focus:shadow-md"
      />

      {suggestions.length > 0 && (
        <ul className="absolute z-10 mt-2 w-full rounded-2xl border bg-white text-black shadow-lg">
          {suggestions.map((suggestion) => (
            <li key={suggestion}>
              <button
                type="button"
                onClick={() => handleSelect(suggestion)}
                className="w-full px-6 py-3 text-left hover:bg-gray-100"
              >
                {suggestion}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
