"use client"

import React from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Filter, Clock, MapPin, Star, Plane, Building2, Users, Wifi, UtensilsCrossed, Waves, Dumbbell } from "lucide-react"

const flightResults = [
  {
    id: "f1",
    airline: "Emirates",
    logo: "https://images.unsplash.com/photo-1583202702911-e528b2091c39?w=60&h=60&fit=crop",
    from: "Dubai (DXB)",
    to: "Istanbul (IST)",
    departure: "08:00",
    arrival: "12:15",
    duration: "4h 15m",
    price: 320,
    class: "Economy",
    rating: 4.8,
    stops: "Non-stop",
    aircraft: "Boeing 777-300ER",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=300&h=200&fit=crop",
  },
  {
    id: "f2",
    airline: "Qatar Airways",
    logo: "https://images.unsplash.com/photo-1583202702911-e528b2091c39?w=60&h=60&fit=crop",
    from: "Dubai (DXB)",
    to: "Istanbul (IST)",
    departure: "14:30",
    arrival: "18:50",
    duration: "4h 20m",
    price: 285,
    class: "Economy",
    rating: 4.7,
    stops: "Non-stop",
    aircraft: "Airbus A350-900",
    image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=300&h=200&fit=crop",
  },
  {
    id: "f3",
    airline: "Turkish Airlines",
    logo: "https://images.unsplash.com/photo-1583202702911-e528b2091c39?w=60&h=60&fit=crop",
    from: "Dubai (DXB)",
    to: "Istanbul (IST)",
    departure: "22:45",
    arrival: "03:00+1",
    duration: "4h 15m",
    price: 245,
    class: "Economy",
    rating: 4.5,
    stops: "Non-stop",
    aircraft: "Boeing 787-9",
    image: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=300&h=200&fit=crop",
  },
  {
    id: "f4",
    airline: "Emirates",
    logo: "https://images.unsplash.com/photo-1583202702911-e528b2091c39?w=60&h=60&fit=crop",
    from: "Dubai (DXB)",
    to: "Istanbul (IST)",
    departure: "06:15",
    arrival: "12:45",
    duration: "6h 30m",
    price: 195,
    class: "Economy",
    rating: 4.6,
    stops: "1 stop (Bahrain)",
    aircraft: "Airbus A380",
    image: "https://images.unsplash.com/photo-1540339832862-474599807836?w=300&h=200&fit=crop",
  },
  {
    id: "f5",
    airline: "Flydubai",
    logo: "https://images.unsplash.com/photo-1583202702911-e528b2091c39?w=60&h=60&fit=crop",
    from: "Dubai (DXB)",
    to: "Istanbul (SAW)",
    departure: "11:00",
    arrival: "15:10",
    duration: "4h 10m",
    price: 175,
    class: "Economy",
    rating: 4.2,
    stops: "Non-stop",
    aircraft: "Boeing 737 MAX 8",
    image: "https://images.unsplash.com/photo-1542296332-2e4473faf563?w=300&h=200&fit=crop",
  },
]

const hotelResults = [
  {
    id: "h1",
    name: "The Ritz-Carlton Istanbul",
    location: "Sisli, Istanbul",
    stars: 5,
    rating: 4.9,
    reviews: 2340,
    pricePerNight: 280,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
    amenities: ["wifi", "pool", "restaurant", "gym"],
    roomType: "Deluxe King Room",
    freeCancellation: true,
    breakfastIncluded: true,
  },
  {
    id: "h2",
    name: "Four Seasons Bosphorus",
    location: "Besiktas, Istanbul",
    stars: 5,
    rating: 4.8,
    reviews: 1890,
    pricePerNight: 350,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop",
    amenities: ["wifi", "pool", "restaurant", "gym"],
    roomType: "Superior Bosphorus View",
    freeCancellation: true,
    breakfastIncluded: true,
  },
  {
    id: "h3",
    name: "Hilton Istanbul Bomonti",
    location: "Bomonti, Istanbul",
    stars: 5,
    rating: 4.6,
    reviews: 3120,
    pricePerNight: 145,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop",
    amenities: ["wifi", "pool", "restaurant", "gym"],
    roomType: "Executive Room",
    freeCancellation: true,
    breakfastIncluded: false,
  },
  {
    id: "h4",
    name: "Pera Palace Hotel",
    location: "Beyoglu, Istanbul",
    stars: 5,
    rating: 4.7,
    reviews: 1560,
    pricePerNight: 220,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop",
    amenities: ["wifi", "restaurant", "gym"],
    roomType: "Heritage Room",
    freeCancellation: false,
    breakfastIncluded: true,
  },
  {
    id: "h5",
    name: "Holiday Inn Old City",
    location: "Sultanahmet, Istanbul",
    stars: 4,
    rating: 4.3,
    reviews: 2780,
    pricePerNight: 85,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=300&fit=crop",
    amenities: ["wifi", "restaurant"],
    roomType: "Standard Double Room",
    freeCancellation: true,
    breakfastIncluded: false,
  },
]

const amenityIcons: Record<string, React.ElementType> = {
  wifi: Wifi,
  pool: Waves,
  restaurant: UtensilsCrossed,
  gym: Dumbbell,
}

export default function SearchPage() {
  const searchParams = useSearchParams()
  const initialMode = searchParams.get("mode") || "flight"
  const [selectedMode, setSelectedMode] = useState<"flight" | "hotel">(initialMode as "flight" | "hotel")

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Search Results</h1>
          <p className="text-gray-600">
            {selectedMode === "flight"
              ? `Dubai to Istanbul - ${flightResults.length} flights found`
              : `Istanbul - ${hotelResults.length} hotels found`}
          </p>
        </motion.div>

        {/* Mode Selector */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2 mb-8">
          <motion.button
            onClick={() => setSelectedMode("flight")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
              selectedMode === "flight"
                ? "bg-gradient-to-l from-sky-500 to-blue-600 text-white shadow-lg"
                : "bg-white text-gray-600 hover:bg-gray-100 shadow-md"
            }`}
          >
            <Plane className="h-5 w-5" />
            Flights
          </motion.button>
          <motion.button
            onClick={() => setSelectedMode("hotel")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
              selectedMode === "hotel"
                ? "bg-gradient-to-l from-sky-500 to-blue-600 text-white shadow-lg"
                : "bg-white text-gray-600 hover:bg-gray-100 shadow-md"
            }`}
          >
            <Building2 className="h-5 w-5" />
            Hotels
          </motion.button>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="lg:w-80">
            <div className="card sticky top-24">
              <div className="flex items-center mb-6">
                <Filter className="w-5 h-5 me-2 text-sky-500" />
                <h2 className="text-xl font-bold text-gray-800">Filters</h2>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-3">Price Range</h3>
                <input
                  type="range"
                  min={selectedMode === "flight" ? 100 : 50}
                  max={selectedMode === "flight" ? 500 : 500}
                  className="w-full accent-sky-500"
                />
                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>{selectedMode === "flight" ? "$100" : "$50"}</span>
                  <span>$500</span>
                </div>
              </div>

              {selectedMode === "flight" ? (
                <>
                  {/* Departure Time */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-800 mb-3">Departure Time</h3>
                    <div className="space-y-2">
                      {[
                        { label: "Morning", time: "6AM - 12PM" },
                        { label: "Afternoon", time: "12PM - 6PM" },
                        { label: "Evening", time: "6PM - 12AM" },
                        { label: "Night", time: "12AM - 6AM" },
                      ].map((slot) => (
                        <label key={slot.label} className="flex items-center">
                          <input type="checkbox" className="me-2 accent-sky-500" />
                          <div>
                            <div className="font-medium text-sm">{slot.label}</div>
                            <div className="text-gray-500 text-xs">{slot.time}</div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Stops */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-800 mb-3">Stops</h3>
                    <div className="space-y-2">
                      {["Non-stop", "1 Stop", "2+ Stops"].map((stop) => (
                        <label key={stop} className="flex items-center">
                          <input type="checkbox" className="me-2 accent-sky-500" />
                          <span className="text-sm">{stop}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Airlines */}
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-3">Airlines</h3>
                    <div className="space-y-2">
                      {["Emirates", "Qatar Airways", "Turkish Airlines", "Flydubai"].map((airline) => (
                        <label key={airline} className="flex items-center">
                          <input type="checkbox" className="me-2 accent-sky-500" />
                          <span className="text-sm">{airline}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Star Rating */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-800 mb-3">Star Rating</h3>
                    <div className="space-y-2">
                      {[5, 4, 3].map((stars) => (
                        <label key={stars} className="flex items-center">
                          <input type="checkbox" className="me-2 accent-sky-500" />
                          <div className="flex items-center gap-1">
                            {[...Array(stars)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                            ))}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-800 mb-3">Amenities</h3>
                    <div className="space-y-2">
                      {["Free Wi-Fi", "Pool", "Restaurant", "Gym", "Free Cancellation", "Breakfast Included"].map(
                        (amenity) => (
                          <label key={amenity} className="flex items-center">
                            <input type="checkbox" className="me-2 accent-sky-500" />
                            <span className="text-sm">{amenity}</span>
                          </label>
                        )
                      )}
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-3">Location</h3>
                    <div className="space-y-2">
                      {["Sultanahmet", "Beyoglu", "Besiktas", "Sisli", "Bomonti"].map((area) => (
                        <label key={area} className="flex items-center">
                          <input type="checkbox" className="me-2 accent-sky-500" />
                          <span className="text-sm">{area}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>

          {/* Results */}
          <div className="flex-1">
            {/* Sort Options */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-between items-center mb-6"
            >
              <div className="flex items-center gap-4">
                <span className="text-gray-700">Sort by:</span>
                <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500">
                  <option>Price (Low to High)</option>
                  <option>Price (High to Low)</option>
                  {selectedMode === "flight" ? <option>Duration</option> : <option>Guest Rating</option>}
                  <option>Rating</option>
                </select>
              </div>
            </motion.div>

            {/* Flight Results */}
            {selectedMode === "flight" && (
              <div className="space-y-6">
                {flightResults.map((flight, index) => (
                  <motion.div
                    key={flight.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="flex flex-col lg:flex-row gap-6">
                      <div className="lg:w-48 h-32 lg:h-auto">
                        <Image
                          src={flight.image}
                          alt={flight.airline}
                          width={300}
                          height={200}
                          className="w-full h-full object-cover rounded-xl"
                        />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                              <Plane className="w-5 h-5 text-sky-600" />
                            </div>
                            <div>
                              <h3 className="font-bold text-gray-800">{flight.airline}</h3>
                              <div className="flex items-center">
                                <Star className="w-4 h-4 text-yellow-400 fill-current me-1" />
                                <span className="text-sm text-gray-600">{flight.rating}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-end">
                            <div className="text-2xl font-bold text-gray-800">${flight.price}</div>
                            <div className="text-sm text-gray-600">{flight.class}</div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-8 flex-1">
                            <div className="text-center">
                              <div className="text-xl font-bold text-gray-800">{flight.departure}</div>
                              <div className="text-sm text-gray-600">{flight.from}</div>
                            </div>

                            <div className="flex-1 flex flex-col items-center">
                              <div className="text-xs text-gray-500 mb-1">{flight.duration}</div>
                              <div className="w-full border-t-2 border-dashed border-gray-300 relative">
                                <Plane className="absolute top-1/2 start-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-sky-500 bg-gray-50" />
                              </div>
                              <div className="text-xs text-gray-500 mt-1">{flight.stops}</div>
                            </div>

                            <div className="text-center">
                              <div className="text-xl font-bold text-gray-800">{flight.arrival}</div>
                              <div className="text-sm text-gray-600">{flight.to}</div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span>{flight.aircraft}</span>
                          </div>

                          <Link href={`/flight/${flight.id}`}>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="btn-primary"
                            >
                              View Details
                            </motion.button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Hotel Results */}
            {selectedMode === "hotel" && (
              <div className="space-y-6">
                {hotelResults.map((hotel, index) => (
                  <motion.div
                    key={hotel.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="flex flex-col lg:flex-row gap-6">
                      <div className="lg:w-64 h-48 lg:h-auto relative">
                        <Image
                          src={hotel.image}
                          alt={hotel.name}
                          width={400}
                          height={300}
                          className="w-full h-full object-cover rounded-xl"
                        />
                        {hotel.freeCancellation && (
                          <span className="absolute top-3 start-3 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-lg">
                            Free Cancellation
                          </span>
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              {[...Array(hotel.stars)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                              ))}
                            </div>
                            <h3 className="text-xl font-bold text-gray-800">{hotel.name}</h3>
                            <div className="flex items-center text-gray-600 mt-1">
                              <MapPin className="w-4 h-4 me-1" />
                              <span className="text-sm">{hotel.location}</span>
                            </div>
                          </div>
                          <div className="text-end">
                            <div className="text-2xl font-bold text-gray-800">${hotel.pricePerNight}</div>
                            <div className="text-sm text-gray-600">per night</div>
                          </div>
                        </div>

                        <div className="mb-3">
                          <span className="text-sm text-gray-700 font-medium">{hotel.roomType}</span>
                        </div>

                        <div className="flex items-center gap-3 mb-4">
                          {hotel.amenities.map((amenity) => {
                            const IconComp = amenityIcons[amenity]
                            return IconComp ? (
                              <div
                                key={amenity}
                                className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center"
                                title={amenity}
                              >
                                <IconComp className="w-4 h-4 text-gray-600" />
                              </div>
                            ) : null
                          })}
                          {hotel.breakfastIncluded && (
                            <span className="text-xs bg-sky-50 text-sky-700 px-2 py-1 rounded-lg font-medium">
                              Breakfast Included
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="bg-sky-600 text-white text-sm font-bold px-2 py-1 rounded-lg">
                              {hotel.rating}
                            </span>
                            <span className="text-sm text-gray-600">
                              Excellent ({hotel.reviews.toLocaleString()} reviews)
                            </span>
                          </div>

                          <Link href={`/hotel/${hotel.id}`}>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="btn-primary"
                            >
                              View Hotel
                            </motion.button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
