"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Search, MapPin, Calendar, Users, Plane, Building2, BedDouble } from "lucide-react"
import Link from "next/link"
import AirportSearch from "./AirportSearch"


const bookingModes = [
  { value: "flight", label: "Flights", icon: Plane },
  { value: "hotel", label: "Hotels", icon: Building2 },
]

type Airport = {
  airport_name: string
  city: string
  country: string
  code: string
}

export default function SearchBox() {
  const [selectedMode, setSelectedMode] = useState("flight");
  const [origin, setOrigin] = useState<Airport | null>(null);
  const [date, setDate] = useState(Date);
  const [destination, setDestination] = useState<Airport | null>(null);

  const router = useRouter();

  const handleSearch = () => {
    if (!origin || !destination || !date) return

    router.push(
      `/search?origin=${origin.code}&destination=${destination.code}&date=${date}`
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="bg-white rounded-2xl shadow-2xl p-8 max-w-6xl mx-auto"
    >
      {/* Booking Mode Selector */}
      <div className="flex gap-2 mb-6">
        {bookingModes.map((mode) => {
          const IconComponent = mode.icon
          return (
            <motion.button
              key={mode.value}
              onClick={() => setSelectedMode(mode.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${selectedMode === mode.value
                ? "bg-gradient-to-l from-sky-500 to-blue-600 text-white shadow-lg"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
            >
              <IconComponent className="h-5 w-5" />
              <span>{mode.label}</span>
            </motion.button>
          )
        })}
      </div>

      {/* Flights Search Form */}
      {selectedMode === "flight" && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <AirportSearch
            origin={origin}
            destination={destination}
            setOrigin={setOrigin}
            setDestination={setDestination}
          />
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">موعد الانطلاق</label>
            <div className="relative">
              <Calendar className="absolute start-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="date"
                className="w-full ps-10 pe-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-300"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">عدد الركاب</label>
            <div className="relative">
              <Users className="absolute start-3 top-3 h-5 w-5 text-gray-400" />
              <select className="w-full ps-10 pe-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-300">
                <option>1 مسافر</option>
                <option>2 مسافرين</option>
                <option>3 مسافرين</option>
                <option>4+ مسافرين</option>
              </select>
            </div>
          </div>

          <div className="flex items-end">
              <motion.button
                onClick={handleSearch}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full btn-primary flex items-center justify-center"
              >
                <Search className="h-5 w-5 me-2" />
                <span>ابحث</span>
              </motion.button>
          </div>
        </div>
      )}

      {/* Hotels Search Form */}
      {selectedMode === "hotel" && (
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="md:col-span-2 space-y-2">
            <label className="text-sm font-medium text-gray-900">Destination</label>
            <div className="relative">
              <MapPin className="absolute start-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="City or hotel name"
                className="w-full ps-10 pe-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-300"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Check-in</label>
            <div className="relative">
              <Calendar className="absolute start-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="date"
                className="w-full ps-10 pe-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-300"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Check-out</label>
            <div className="relative">
              <Calendar className="absolute start-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="date"
                className="w-full ps-10 pe-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-300"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Guests & Rooms</label>
            <div className="relative">
              <BedDouble className="absolute start-3 top-3 h-5 w-5 text-gray-400" />
              <select className="w-full ps-10 pe-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-300">
                <option>1 Guest, 1 Room</option>
                <option>2 Guests, 1 Room</option>
                <option>2 Guests, 2 Rooms</option>
                <option>4 Guests, 2 Rooms</option>
              </select>
            </div>
          </div>

          <div className="flex items-end">
            <Link href="/search?mode=hotel" className="w-full">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full btn-primary flex items-center justify-center"
              >
                <Search className="h-5 w-5 me-2" />
                Search Hotels
              </motion.button>
            </Link>
          </div>
        </div>
      )}
    </motion.div>
  )
}
