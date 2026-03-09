"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import {
  Calendar,
  MapPin,
  Clock,
  User,
  Settings,
  Bell,
  CreditCard,
  Plane,
  Building2,
} from "lucide-react"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("bookings")

  const user = {
    name: "Sara Al-Rashid",
    email: "sara.alrashid@example.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
  }

  const bookings = [
    {
      id: "1",
      type: "flight",
      provider: "Emirates",
      from: "Dubai",
      to: "Istanbul",
      date: "2026-04-20",
      time: "08:00",
      status: "confirmed",
      bookingRef: "EK-482910",
      price: 320,
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=300&h=200&fit=crop",
    },
    {
      id: "2",
      type: "hotel",
      provider: "The Ritz-Carlton Istanbul",
      from: "Istanbul",
      to: "",
      date: "2026-04-20",
      time: "3 nights",
      status: "confirmed",
      bookingRef: "RC-581023",
      price: 840,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&h=200&fit=crop",
    },
    {
      id: "3",
      type: "flight",
      provider: "Qatar Airways",
      from: "Dubai",
      to: "Cairo",
      date: "2026-03-10",
      time: "14:30",
      status: "completed",
      bookingRef: "QR-194853",
      price: 210,
      image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=300&h=200&fit=crop",
    },
    {
      id: "4",
      type: "hotel",
      provider: "Four Seasons Cairo",
      from: "Cairo",
      to: "",
      date: "2026-03-10",
      time: "2 nights",
      status: "completed",
      bookingRef: "FS-392016",
      price: 520,
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=300&h=200&fit=crop",
    },
    {
      id: "5",
      type: "flight",
      provider: "Turkish Airlines",
      from: "Dubai",
      to: "Maldives",
      date: "2026-02-15",
      time: "22:45",
      status: "cancelled",
      bookingRef: "TK-720145",
      price: 420,
      image: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=300&h=200&fit=crop",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-blue-100 text-blue-800"
      case "completed":
        return "bg-green-100 text-green-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome back, {user.name}!</h1>
              <p className="text-gray-600">Manage your flights, hotel stays, and account</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="p-2 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <Bell className="w-5 h-5 text-gray-600" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="p-2 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <Settings className="w-5 h-5 text-gray-600" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Profile Card */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
            <div className="card text-center">
              <Image
                src={user.avatar}
                alt={user.name}
                width={100}
                height={100}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-800 mb-2">{user.name}</h3>
              <p className="text-gray-600 mb-4">{user.email}</p>

              <div className="space-y-3">
                <Link
                  href="/wallet"
                  className="flex items-center justify-center w-full py-2 px-4 bg-sky-50 text-sky-600 rounded-xl hover:bg-sky-100 transition-colors"
                >
                  <CreditCard className="w-4 h-4 me-2" />
                  Wallet
                </Link>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center justify-center w-full py-2 px-4 bg-gray-50 text-gray-600 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <User className="w-4 h-4 me-2" />
                  Edit Profile
                </motion.button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="card mt-6">
              <h3 className="font-bold text-gray-800 mb-4">Travel Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Flights Booked</span>
                  <span className="font-semibold">14</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Hotel Nights</span>
                  <span className="font-semibold">28</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Countries Visited</span>
                  <span className="font-semibold">8</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Saved</span>
                  <span className="font-semibold text-green-600">$1,230</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3"
          >
            {/* Tabs */}
            <div className="flex gap-1 mb-8 bg-gray-100 p-1 rounded-xl">
              {[
                { id: "bookings", label: "My Bookings" },
                { id: "wallet", label: "Wallet" },
                { id: "profile", label: "Profile" },
              ].map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
                    activeTab === tab.id ? "bg-white text-sky-600 shadow-md" : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  {tab.label}
                </motion.button>
              ))}
            </div>

            {activeTab === "bookings" && (
              <div className="space-y-6">
                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <Link href="/search?mode=flight" className="card hover:shadow-2xl transition-all duration-300 text-center group">
                    <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-sky-200 transition-colors">
                      <Plane className="w-6 h-6 text-sky-600" />
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">Book a Flight</h3>
                    <p className="text-gray-600 text-sm">Search flights from top airlines</p>
                  </Link>

                  <Link href="/search?mode=hotel" className="card hover:shadow-2xl transition-all duration-300 text-center group">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                      <Building2 className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">Book a Hotel</h3>
                    <p className="text-gray-600 text-sm">Find the perfect place to stay</p>
                  </Link>

                  <Link href="/wallet" className="card hover:shadow-2xl transition-all duration-300 text-center group">
                    <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-200 transition-colors">
                      <CreditCard className="w-6 h-6 text-amber-600" />
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">Manage Wallet</h3>
                    <p className="text-gray-600 text-sm">Add funds and view transactions</p>
                  </Link>
                </div>

                {/* Recent Bookings */}
                <div className="card">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Recent Bookings</h2>
                    <Link href="#" className="text-sky-500 hover:text-sky-600 font-semibold">
                      View All
                    </Link>
                  </div>

                  <div className="space-y-6">
                    {bookings.map((booking, index) => (
                      <motion.div
                        key={booking.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        className="flex flex-col md:flex-row gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                      >
                        <div className="md:w-32 h-20 md:h-auto">
                          <Image
                            src={booking.image}
                            alt={booking.provider}
                            width={128}
                            height={80}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        </div>

                        <div className="flex-1">
                          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                            <div className="flex items-center gap-3">
                              {booking.type === "flight" ? (
                                <Plane className="w-5 h-5 text-sky-600" />
                              ) : (
                                <Building2 className="w-5 h-5 text-sky-600" />
                              )}
                              <div>
                                <h3 className="font-bold text-gray-800">{booking.provider}</h3>
                                <p className="text-gray-600">
                                  {booking.type === "flight"
                                    ? `${booking.from} → ${booking.to}`
                                    : booking.from}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 mt-2 md:mt-0">
                              <span className="font-bold text-gray-800">${booking.price}</span>
                              <span
                                className={`px-3 py-1 rounded-full text-sm font-semibold capitalize ${getStatusColor(booking.status)} w-fit`}
                              >
                                {booking.status}
                              </span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 me-1" />
                              {booking.date}
                            </div>
                            <div className="flex items-center">
                              <Clock className="w-4 h-4 me-1" />
                              {booking.time}
                            </div>
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 me-1" />
                              {booking.type === "flight" ? "Flight" : "Hotel"}
                            </div>
                            <div className="text-gray-500">Ref: {booking.bookingRef}</div>
                          </div>

                          <div className="flex justify-end mt-4 gap-2">
                            {booking.status === "confirmed" && (
                              <>
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  className="px-4 py-2 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                                >
                                  Modify
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.05 }}
                                  className="px-4 py-2 text-sm bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
                                >
                                  Cancel
                                </motion.button>
                              </>
                            )}
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              className="px-4 py-2 text-sm bg-sky-50 text-sky-600 border border-sky-200 rounded-lg hover:bg-sky-100 transition-colors"
                            >
                              View Details
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "wallet" && (
              <div className="card">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Wallet Overview</h2>
                <div className="text-center py-12">
                  <CreditCard className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Manage your wallet from the dedicated wallet page</p>
                  <Link href="/wallet" className="btn-primary">
                    Go to Wallet
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "profile" && (
              <div className="card">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Profile Settings</h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                      <input
                        type="text"
                        defaultValue="Sara"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                      <input
                        type="text"
                        defaultValue="Al-Rashid"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      defaultValue="sara.alrashid@example.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      defaultValue="+971 55 123 4567"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary"
                  >
                    Update Profile
                  </motion.button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
