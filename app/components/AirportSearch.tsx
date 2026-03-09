"use client";

import { useState } from "react";
import airports from "@/resources/airports.json";
import { AirportInput } from "./AirportInput";

type Airport = {
    airport_name: string
    city: string
    country: string
    code: string
}

type AirportSearchProps = {
    origin: Airport | null
    destination: Airport | null
    setOrigin: (airport: Airport) => void
    setDestination: (airport: Airport) => void
  }

export default function AirporSearch({origin, destination, setOrigin, setDestination}:AirportSearchProps) {

    return (<>
        <AirportInput
        label="من"
        placeholder="Departure city"
        value={origin}
        onSelect={setOrigin}
      />
      <AirportInput
        label="إلى"
        placeholder="Destination city"
        value={destination}
        onSelect={setDestination}
      />
        </>
    );
}