"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useState } from "react"
import { ArrowRight, Plane, Clock, CreditCard, AlertTriangle, Star } from "lucide-react"
import Link from "next/link"

const flightData: Record<string, {
  id: string
  airline: string
  from: string
  to: string
  departure: string
  arrival: string
  duration: string
  price: number
  class: string
  aircraft: string
  rating: number
  stops: string
  image: string
}> = {
  f1: {
    id: "f1",
    airline: "Emirates",
    from: "Dubai (DXB)",
    to: "Istanbul (IST)",
    departure: "08:00",
    arrival: "12:15",
    duration: "4h 15m",
    price: 320,
    class: "Economy",
    aircraft: "Boeing 777-300ER",
    rating: 4.8,
    stops: "Non-stop",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=400&fit=crop",
  },
  f2: {
    id: "f2",
    airline: "Qatar Airways",
    from: "Dubai (DXB)",
    to: "Istanbul (IST)",
    departure: "14:30",
    arrival: "18:50",
    duration: "4h 20m",
    price: 285,
    class: "Economy",
    aircraft: "Airbus A350-900",
    rating: 4.7,
    stops: "Non-stop",
    image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=800&h=400&fit=crop",
  },
  f3: {
    id: "f3",
    airline: "Turkish Airlines",
    from: "Dubai (DXB)",
    to: "Istanbul (IST)",
    departure: "22:45",
    arrival: "03:00+1",
    duration: "4h 15m",
    price: 245,
    class: "Economy",
    aircraft: "Boeing 787-9",
    rating: 4.5,
    stops: "Non-stop",
    image: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800&h=400&fit=crop",
  },
  f4: {
    id: "f4",
    airline: "Emirates",
    from: "Dubai (DXB)",
    to: "Istanbul (IST)",
    departure: "06:15",
    arrival: "12:45",
    duration: "6h 30m",
    price: 195,
    class: "Economy",
    aircraft: "Airbus A380",
    rating: 4.6,
    stops: "1 stop (Bahrain)",
    image: "https://images.unsplash.com/photo-1540339832862-474599807836?w=800&h=400&fit=crop",
  },
  f5: {
    id: "f5",
    airline: "Flydubai",
    from: "Dubai (DXB)",
    to: "Istanbul (SAW)",
    departure: "11:00",
    arrival: "15:10",
    duration: "4h 10m",
    price: 175,
    class: "Economy",
    aircraft: "Boeing 737 MAX 8",
    rating: 4.2,
    stops: "Non-stop",
    image: "https://images.unsplash.com/photo-1542296332-2e4473faf563?w=800&h=400&fit=crop",
  },
}

const defaultFlight = flightData.f1

export default function FlightDetailPage({ params }: { params: { id: string } }) {
  const [showWalletAlert, setShowWalletAlert] = useState(false)

  const flight = flightData[params.id] || defaultFlight

  const handleBooking = () => {
    setShowWalletAlert(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="mb-6">
          <Link href="/search?mode=flight" className="flex items-center text-sky-500 hover:text-sky-600">
            <ArrowRight className="w-5 h-5 me-2" />
            Back to Flight Results
          </Link>
        </motion.div>

        {/* Flight Image */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden">
            <Image src={flight.image} alt={flight.airline} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-6 start-6 text-white">
              <div className="flex items-center mb-2">
                <Plane className="h-8 w-8 me-3" />
                <h1 className="text-3xl md:text-4xl font-bold">{flight.airline}</h1>
              </div>
              <p className="text-xl">
                {flight.from} → {flight.to}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Flight Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Flight Details</h2>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="font-bold text-gray-800">{flight.rating}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Departure</h3>
                  <div className="text-2xl font-bold text-gray-800">{flight.departure}</div>
                  <div className="text-gray-600">{flight.from}</div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Arrival</h3>
                  <div className="text-2xl font-bold text-gray-800">{flight.arrival}</div>
                  <div className="text-gray-600">{flight.to}</div>
                </div>
              </div>

              {/* Route Visualization */}
              <div className="mb-6">
                <div className="flex items-center justify-between relative">
                  <div className="w-4 h-4 bg-sky-500 rounded-full"></div>
                  <div className="flex-1 mx-4 relative">
                    <div className="border-t-2 border-dashed border-gray-300"></div>
                    <Plane className="absolute top-1/2 start-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-sky-500 bg-white" />
                  </div>
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                </div>
                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>Dubai</span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 me-1" />
                    {flight.duration}
                  </span>
                  <span>Istanbul</span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-sm text-gray-600">Aircraft</div>
                  <div className="font-semibold">{flight.aircraft}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Class</div>
                  <div className="font-semibold">{flight.class}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Duration</div>
                  <div className="font-semibold">{flight.duration}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Stops</div>
                  <div className="font-semibold">{flight.stops}</div>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Included Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  "Free Wi-Fi",
                  "In-flight Entertainment",
                  "Complimentary Meal",
                  "Extra Legroom",
                  "Priority Boarding",
                  "23kg Checked Baggage",
                ].map((amenity) => (
                  <div key={amenity} className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full me-3"></div>
                    <span className="text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <div className="card sticky top-24">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Book This Flight</h2>

              <div className="mb-6 p-4 bg-sky-50 rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Base Price</span>
                  <span className="font-semibold">${flight.price}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">{"Taxes & Fees"}</span>
                  <span className="font-semibold">$45</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total</span>
                  <span>${flight.price + 45}</span>
                </div>
              </div>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Seat Preference</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent">
                    <option>Window Seat</option>
                    <option>Aisle Seat</option>
                    <option>No Preference</option>
                  </select>
                </div>
                <motion.button
                  type="button"
                  onClick={handleBooking}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary"
                >
                  <CreditCard className="inline-block w-5 h-5 me-2" />
                  Confirm Booking
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Wallet Alert Modal */}
        {showWalletAlert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full"
            >
              <div className="text-center">
                <AlertTriangle className="w-16 h-16 text-orange-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Insufficient Funds</h3>
                <p className="text-gray-600 mb-6">
                  {"You don't have enough funds in your wallet to complete this booking. Please add funds to continue."}
                </p>
                <div className="flex gap-4">
                  <button onClick={() => setShowWalletAlert(false)} className="flex-1 btn-secondary">
                    Cancel
                  </button>
                  <Link href="/wallet" className="flex-1 btn-primary text-center">
                    Add Funds
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
