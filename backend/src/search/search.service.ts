import { Injectable, OnModuleInit } from '@nestjs/common';
import { Trie } from './structures/trie.js';
import { SEARCH_DATA } from './data/search.data.js';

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

    return this.trie.search(normalizedQuery, limit);
  }
}
