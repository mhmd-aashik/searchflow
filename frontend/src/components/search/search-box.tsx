"use client";

import { useAutocomplete } from "@/src/hooks/use-autocomplete";
import { useId, useState, type KeyboardEvent } from "react";

export function SearchBox() {
  const listId = useId();

  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const { suggestions, isLoading } = useAutocomplete(isOpen ? query : "");

  const showSuggestions = isOpen && suggestions.length > 0;

  const activeSuggestion = showSuggestions
    ? suggestions[activeIndex]
    : undefined;

  function handleSelect(value: string) {
    setQuery(value);
    setIsOpen(false);
    setActiveIndex(-1);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (!showSuggestions) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % suggestions.length);
        break;

      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((prev) =>
          prev <= 0 ? suggestions.length - 1 : prev - 1,
        );
        break;

      case "Enter":
        if (activeSuggestion) {
          e.preventDefault();
          handleSelect(activeSuggestion);
        }
        break;
    }
  }

  return (
    <div className="relative w-full max-w-xl">
      <input
        type="text"
        role="combobox"
        aria-label="Search"
        aria-autocomplete="list"
        aria-expanded={showSuggestions}
        aria-controls={showSuggestions ? listId : undefined}
        aria-activedescendant={
          activeSuggestion ? `${listId}-${activeIndex}` : undefined
        }
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActiveIndex(-1);
          setIsOpen(true);
        }}
        onKeyDown={handleKeyDown}
        onBlur={() => {
          setIsOpen(false);
          setActiveIndex(-1);
        }}
        placeholder="Search anything..."
        autoComplete="off"
        className="w-full rounded-full border px-6 py-4 outline-none focus:shadow-md"
      />

      {isOpen && isLoading && (
        <p role="status" className="px-6 py-2 text-sm text-gray-500">
          Searching...
        </p>
      )}

      {showSuggestions && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Search suggestions"
          className="absolute z-10 mt-2 w-full overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 text-neutral-200 shadow-xl"
        >
          {suggestions.map((suggestion, index) => (
            <li
              key={suggestion}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={activeIndex === index}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleSelect(suggestion)}
              onMouseEnter={() => setActiveIndex(index)}
              className={`cursor-pointer px-6 py-3 transition-colors ${
                activeIndex === index
                  ? "bg-neutral-700 text-white"
                  : "hover:bg-neutral-800"
              }`}
            >
              {suggestion}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
