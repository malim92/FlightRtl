"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useState } from "react"
import {
  ArrowRight,
  Star,
  MapPin,
  CreditCard,
  AlertTriangle,
  Wifi,
  UtensilsCrossed,
  Waves,
  Dumbbell,
  Car,
  Coffee,
  ShieldCheck,
  Clock,
  Users,
} from "lucide-react"
import Link from "next/link"

const hotelData: Record<string, {
  id: string
  name: string
  location: string
  stars: number
  rating: number
  reviews: number
  description: string
  images: string[]
  amenities: { icon: React.ElementType; label: string }[]
  rooms: { type: string; price: number; beds: string; maxGuests: number; size: string }[]
  policies: { label: string; value: string }[]
}> = {
  h1: {
    id: "h1",
    name: "The Ritz-Carlton Istanbul",
    location: "Sisli, Istanbul, Turkey",
    stars: 5,
    rating: 4.9,
    reviews: 2340,
    description:
      "Experience luxury at its finest at The Ritz-Carlton Istanbul. Perched on a hilltop overlooking the Bosphorus, the hotel offers breathtaking views and world-class service. The elegant rooms, award-winning restaurants, and full-service spa make this the perfect retreat for discerning travelers.",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=500&fit=crop",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=500&fit=crop",
    ],
    amenities: [
      { icon: Wifi, label: "Free High-Speed Wi-Fi" },
      { icon: Waves, label: "Infinity Pool & Spa" },
      { icon: UtensilsCrossed, label: "3 Restaurants" },
      { icon: Dumbbell, label: "Fitness Center" },
      { icon: Car, label: "Valet Parking" },
      { icon: Coffee, label: "24/7 Room Service" },
      { icon: ShieldCheck, label: "Free Cancellation" },
      { icon: Clock, label: "24h Concierge" },
    ],
    rooms: [
      { type: "Deluxe King Room", price: 280, beds: "1 King Bed", maxGuests: 2, size: "42 sqm" },
      { type: "Bosphorus View Suite", price: 450, beds: "1 King Bed + Sofa", maxGuests: 3, size: "65 sqm" },
      { type: "Executive Twin Room", price: 310, beds: "2 Twin Beds", maxGuests: 2, size: "38 sqm" },
      { type: "Presidential Suite", price: 1200, beds: "1 King Bed + Living Area", maxGuests: 4, size: "120 sqm" },
    ],
    policies: [
      { label: "Check-in", value: "3:00 PM" },
      { label: "Check-out", value: "12:00 PM" },
      { label: "Cancellation", value: "Free up to 48h before" },
      { label: "Children", value: "Welcome (extra bed available)" },
    ],
  },
}

// Fallback for any hotel ID
const defaultHotel = hotelData.h1

export default function HotelDetailPage({ params }: { params: { id: string } }) {
  const [showWalletAlert, setShowWalletAlert] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState(0)
  const [activeImage, setActiveImage] = useState(0)

  const hotel = hotelData[params.id] || defaultHotel

  const handleBooking = () => {
    setShowWalletAlert(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back Button */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="mb-6">
          <Link href="/search?mode=hotel" className="flex items-center text-sky-500 hover:text-sky-600">
            <ArrowRight className="w-5 h-5 me-2" />
            Back to Hotel Results
          </Link>
        </motion.div>

        {/* Photo Gallery */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 h-[400px]">
            <div className="md:col-span-2 md:row-span-2 relative rounded-s-2xl overflow-hidden">
              <Image
                src={hotel.images[activeImage]}
                alt={hotel.name}
                fill
                className="object-cover cursor-pointer hover:scale-105 transition-transform duration-500"
              />
            </div>
            {hotel.images.slice(1).map((img, idx) => (
              <div
                key={idx}
                className={`relative overflow-hidden cursor-pointer ${
                  idx === 0 ? "rounded-te-2xl" : ""
                } ${idx === 2 ? "rounded-ee-2xl" : ""} hidden md:block`}
                onClick={() => setActiveImage(idx + 1)}
              >
                <Image
                  src={img}
                  alt={`${hotel.name} view ${idx + 2}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Hotel Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Header */}
            <div className="card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    {[...Array(hotel.stars)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">{hotel.name}</h1>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-5 h-5 me-1" />
                    {hotel.location}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-sky-600 text-white text-lg font-bold px-3 py-1 rounded-xl">
                    {hotel.rating}
                  </span>
                  <div className="text-sm text-gray-600">
                    <div className="font-semibold">Excellent</div>
                    <div>{hotel.reviews.toLocaleString()} reviews</div>
                  </div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">{hotel.description}</p>
            </div>

            {/* Amenities */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Hotel Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {hotel.amenities.map((amenity) => (
                  <div key={amenity.label} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <amenity.icon className="w-5 h-5 text-sky-600 shrink-0" />
                    <span className="text-sm text-gray-700">{amenity.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Room Types */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Rooms</h2>
              <div className="space-y-4">
                {hotel.rooms.map((room, index) => (
                  <motion.div
                    key={room.type}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedRoom(index)}
                    className={`flex flex-col md:flex-row md:items-center justify-between p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                      selectedRoom === index
                        ? "bg-sky-50 border-2 border-sky-500"
                        : "bg-gray-50 border-2 border-transparent hover:bg-gray-100"
                    }`}
                  >
                    <div className="mb-3 md:mb-0">
                      <h3 className="font-bold text-gray-800">{room.type}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <span>{room.beds}</span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {room.maxGuests} guests
                        </span>
                        <span>{room.size}</span>
                      </div>
                    </div>
                    <div className="text-end">
                      <div className="text-xl font-bold text-gray-800">${room.price}</div>
                      <div className="text-sm text-gray-600">per night</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Policies */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Hotel Policies</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {hotel.policies.map((policy) => (
                  <div key={policy.label} className="flex justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="text-gray-600">{policy.label}</span>
                    <span className="font-semibold text-gray-800">{policy.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Booking Card */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <div className="card sticky top-24">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Book Your Stay</h2>

              <div className="mb-4 p-3 bg-sky-50 rounded-xl">
                <div className="font-semibold text-gray-800 mb-1">{hotel.rooms[selectedRoom].type}</div>
                <div className="text-sm text-gray-600">{hotel.rooms[selectedRoom].beds}</div>
              </div>

              <div className="mb-6 p-4 bg-gray-50 rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">${hotel.rooms[selectedRoom].price} x 3 nights</span>
                  <span className="font-semibold">${hotel.rooms[selectedRoom].price * 3}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">{"Taxes & Fees"}</span>
                  <span className="font-semibold">$85</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total</span>
                  <span>${hotel.rooms[selectedRoom].price * 3 + 85}</span>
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests</label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent resize-none"
                    placeholder="Late check-in, extra pillows..."
                  />
                </div>

                <motion.button
                  type="button"
                  onClick={handleBooking}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary"
                >
                  <CreditCard className="inline-block w-5 h-5 me-2" />
                  Reserve Now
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
