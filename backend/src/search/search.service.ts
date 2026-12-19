import { Injectable, OnModuleInit } from '@nestjs/common';
import { Trie } from './structures/trie.js';
import { SEARCH_DATA } from './data/search.data.js';
import { SEARCH_POPULARITY } from './data/search-popularity.data.js';

@Injectable()
export class SearchService implements OnModuleInit {
  private readonly trie = new Trie();

  onModuleInit(): void {
    for (const word of SEARCH_DATA) {
      this.trie.insert(word);
    }
  }

  getSuggestions(query: string, limit = 10): string[] {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return [];

    const candidates = this.trie.search(normalizedQuery, SEARCH_DATA.length);

    return candidates
      .sort((a, b) => {
        const scoreA = SEARCH_POPULARITY[a] ?? 0;
        const scoreB = SEARCH_POPULARITY[b] ?? 0;

        return scoreB - scoreA || a.localeCompare(b);
      })
      .slice(0, limit);
  }
}
