"use client";

import { useState } from "react";
import airports from "@/resources/airports.json";

type Airport = {
  airport_name: string
  city: string
  country: string
  code: string
}

type AirportInputProps = {
  label: string
  placeholder: string
  value: Airport | null
  onSelect: (airport: Airport) => void
}

export function AirportInput({ label, placeholder, value, onSelect }: AirportInputProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Airport[]>([]);

  const handleSearch = (val: string) => {
    setQuery(val);
    if (val.length < 2) {
      setResults([]);
      return;
    }
    const filtered = airports
      .filter(a => `${a.airport_name} ${a.city} ${a.code}`.toLowerCase().includes(val.toLowerCase()))
      .slice(0, 8);
    setResults(filtered);
  }

  const handleSelect = (airport: Airport) => {
    setQuery(`${airport.city} (${airport.code})`);
    setResults([]);
    onSelect(airport);
  }

  return (
    <div className="space-y-2 relative">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        type="text"
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder={placeholder}
        className="w-full ps-10 pe-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500"
      />
      {results.length > 0 && (
        <div className="absolute w-full bg-white border rounded-xl shadow-lg max-h-60 overflow-y-auto z-10">
          {results.map((airport, index) => (
            <div
              key={index}
              onClick={() => handleSelect(airport)}
              className="px-4 py-3 hover:bg-gray-100 cursor-pointer"
            >
              <div className="font-medium">{airport.city} ({airport.code})</div>
              <div className="text-sm text-gray-500">{airport.airport_name} — {airport.country}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}