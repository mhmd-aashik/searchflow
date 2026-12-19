class TrieNode {
  children = new Map<string, TrieNode>();
  isEndOfWord = false;
}

export class Trie {
  private readonly root = new TrieNode();

  insert(word: string): void {
    let node = this.root;

    for (const char of word.toLowerCase()) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode());
      }

      node = node.children.get(char)!;
    }

    node.isEndOfWord = true;
  }

  search(prefix: string, limit = 10): string[] {
    prefix = prefix.toLowerCase();
    let node = this.root;

    for (const char of prefix) {
      const child = node.children.get(char);

      if (!child) return [];

      node = child;
    }

    const results: string[] = [];

    this.collect(node, prefix, results, limit);

    return results;
  }

  private collect(
    node: TrieNode,
    word: string,
    results: string[],
    limit: number,
  ): void {
    if (results.length >= limit) return;

    if (node.isEndOfWord) {
      results.push(word);
    }

    for (const [char, child] of node.children) {
      if (results.length >= limit) break;

      this.collect(child, word + char, results, limit);
    }
  }
}
