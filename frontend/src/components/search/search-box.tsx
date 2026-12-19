"use client";

import { useAutocomplete } from "@/src/hooks/use-autocomplete";
import { ArrowIcon, CloseIcon, MicIcon, SearchIcon } from "./icons";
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

  function handleClear() {
    setQuery("");
    setIsOpen(false);
    setActiveIndex(-1);
  }

  function handleVoice() {
    const globalWindow = window as unknown as Record<string, unknown>;
    const Recognition = (globalWindow.SpeechRecognition ??
      globalWindow.webkitSpeechRecognition) as
      | (new () => {
          lang: string;
          start(): void;
          onresult: (event: { results: Array<Array<{ transcript: string }>> }) => void;
        })
      | undefined;

    if (!Recognition) return;

    const recognition = new Recognition();
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      setActiveIndex(-1);
      setIsOpen(true);
    };
    recognition.start();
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

  function highlightMatch(text: string) {
    const needle = query.trim().toLowerCase();
    if (!needle) return text;

    const index = text.toLowerCase().indexOf(needle);
    if (index === -1) return text;

    return (
      <>
        {text.slice(0, index)}
        <strong className="font-semibold">
          {text.slice(index, index + needle.length)}
        </strong>
        {text.slice(index + needle.length)}
      </>
    );
  }

  return (
    <div className="relative w-full max-w-xl">
      <div className="relative">
        <SearchIcon
          className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400"
        />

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
          className="w-full rounded-full border border-neutral-300 bg-transparent py-4 pl-12 pr-20 text-neutral-900 outline-none focus:border-blue-500 focus:shadow-md dark:border-neutral-600 dark:text-neutral-100"
        />

        <button
          type="button"
          aria-label="Search by voice"
          onClick={handleVoice}
          className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center justify-center text-neutral-400 hover:text-neutral-600"
        >
          <MicIcon className="h-5 w-5" />
        </button>

        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={handleClear}
            className="absolute right-12 top-1/2 flex -translate-y-1/2 items-center justify-center text-neutral-400 hover:text-neutral-600"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        )}
      </div>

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
              className={`group flex cursor-pointer items-center justify-between px-6 py-3 transition-colors ${
                activeIndex === index
                  ? "bg-neutral-700 text-white"
                  : "hover:bg-neutral-800"
              }`}
            >
              <span className="truncate">{highlightMatch(suggestion)}</span>
              <ArrowIcon
                className={`h-4 w-4 flex-shrink-0 transition-colors ${
                  activeIndex === index
                    ? "text-blue-400"
                    : "text-neutral-500 group-hover:text-neutral-300"
                }`}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
