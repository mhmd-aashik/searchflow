"use client";

import { useEffect, useState } from "react";
import { getSuggestions } from "../lib/api/search";

type SearchState = {
  query: string;
  suggestions: string[];
  isLoading: boolean;
};

export function useAutocomplete(query: string, delay = 300) {
  const normalizedQuery = query.trim();

  const [state, setState] = useState<SearchState>({
    query: "",
    suggestions: [],
    isLoading: false,
  });

  useEffect(() => {
    if (!normalizedQuery) return;

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setState({
        query: normalizedQuery,
        suggestions: [],
        isLoading: true,
      });

      try {
        const results = await getSuggestions(
          normalizedQuery,
          controller.signal,
        );

        if (!controller.signal.aborted) {
          setState({
            query: normalizedQuery,
            suggestions: results,
            isLoading: false,
          });
        }
      } catch {
        if (!controller.signal.aborted) {
          setState({
            query: normalizedQuery,
            suggestions: [],
            isLoading: false,
          });
        }
      }
    }, delay);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [normalizedQuery, delay]);

  // Prevent stale results from being displayed.
  const isCurrentQuery = !!normalizedQuery && state.query === normalizedQuery;

  return {
    suggestions: isCurrentQuery ? state.suggestions : [],
    isLoading: isCurrentQuery && state.isLoading,
  };
}
