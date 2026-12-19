import { SearchBox } from "@/src/components/search/search-box";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 px-6">
      <h1 className="text-6xl font-bold tracking-tight">
        <span className="text-blue-500">Search</span>
        <span className="text-green-500">Flow</span>
      </h1>

      <SearchBox />

      <p className="text-sm text-gray-500">
        Trie-powered intelligent autocomplete
      </p>
    </main>
  );
}
