"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"
import {
  Plane,
  Building2,
  Star,
  ArrowLeft,
  Shield,
  Zap,
  BadgeCheck,
  Wifi,
  UtensilsCrossed,
  Waves,
} from "lucide-react"
import SearchBox from "./components/SearchBox"
import TransportCard from "./components/TransportCard"

const heroImages = [
  "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=1080&fit=crop",
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=1080&fit=crop",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1920&h=1080&fit=crop",
  "https://images.unsplash.com/photo-1542296332-2e4473faf563?w=1920&h=1080&fit=crop",
]

export default function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const services = [
    {
      title: "Flights",
      description: "احجز تزكرتك الوهمية إلى أي مكان في العالم",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=300&fit=crop",
      icon: Plane,
      href: "/search?mode=flight",
    },
    {
      title: "Hotels",
      description: "Find the perfect stay from luxury resorts to boutique hotels across the world",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
      icon: Building2,
      href: "/search?mode=hotel",
    },
  ]

  const testimonials = [
    {
      name: "Sara Al-Rashid",
      role: "Frequent Flyer",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      text: "SafarHub helped me find an amazing deal on a business class flight to Dubai. The hotel was equally impressive!",
      rating: 5,
    },
    {
      name: "Omar Khalil",
      role: "Family Vacationer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      text: "Booked our family vacation flights and a beachfront hotel all in one place. Could not be easier!",
      rating: 5,
    },
    {
      name: "Layla Hassan",
      role: "Solo Traveler",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      text: "The wallet feature is fantastic. I loaded my budget and booked everything without hassle.",
      rating: 5,
    },
  ]

  const features = [
    {
      icon: Zap,
      title: "Best Price Guarantee",
      description: "We compare prices across hundreds of airlines and hotels to get you the best deal",
    },
    {
      icon: BadgeCheck,
      title: "Instant Confirmation",
      description: "Get your flight and hotel confirmations instantly after booking",
    },
    {
      icon: Shield,
      title: "24/7 Support",
      description: "Our travel experts are available around the clock to help with any issues",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: index === currentImageIndex ? 1 : 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              <Image
                src={image}
                alt={`Travel destination ${index + 1}`}
                fill
                className="object-cover"
                priority={index === 0}
              />
            </motion.div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/40 to-black/60" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-bold mb-6 text-balance "
          >
            {"سفر "}
            <span className="bg-gradient-to-l from-sky-400 to-blue-500 bg-clip-text text-transparent ">
             هب
            </span>
            {"  احجز الآن تذكرتك الوهمية إلى أي مكان"}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl md:text-2xl mb-8 text-gray-200 text-pretty "
          >
            تذاكر طيران و حجوزات فندقية وهمية لمواعيد السفارات </motion.p>
        </div>
      </section>

      {/* Search Box */}
      <section className="relative -mt-20 z-20 max-w-6xl mx-auto px-4">
        <SearchBox />
      </section>

      {/* Our Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4 text-balance">Explore Our Services</h2>
            <p className="text-xl text-gray-600">Everything you need for the perfect trip</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {services.map((service, index) => (
              <TransportCard
                key={service.title}
                title={service.title}
                description={service.description}
                image={service.image}
                icon={service.icon}
                href={service.href}
                delay={index * 0.15}
              />
            ))}
          </div>
        </div>
      </section>

      

      {/* Hotel Amenities Highlight */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4 text-balance">Hotels with Everything You Need</h2>
          <p className="text-xl text-gray-600">Our partner hotels come with top-tier amenities</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Wifi, label: "Free Wi-Fi" },
            { icon: UtensilsCrossed, label: "Breakfast Included" },
            { icon: Waves, label: "Pool & Spa" },
            { icon: Shield, label: "Free Cancellation" },
          ].map((amenity, index) => (
            <motion.div
              key={amenity.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="card text-center"
            >
              <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <amenity.icon className="h-7 w-7 text-sky-600" />
              </div>
              <h4 className="font-semibold text-gray-800">{amenity.label}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4 text-balance">Why Choose SafarHub?</h2>
            <p className="text-xl text-gray-600">Experience the difference with our platform</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="card text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-l from-sky-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4 text-balance">What Our Travelers Say</h2>
          <p className="text-xl text-gray-600">Real experiences from real people</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="card text-center"
            >
              <Image
                src={testimonial.image}
                alt={testimonial.name}
                width={100}
                height={100}
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />
              <div className="flex justify-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">{`"${testimonial.text}"`}</p>
              <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
              <p className="text-gray-500 text-sm">{testimonial.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-4xl font-bold text-white mb-6 text-balance">Ready for Your Next Adventure?</h2>
            <p className="text-xl text-white/90 mb-8 text-pretty">
              Join thousands of travelers who book their flights and hotels with SafarHub every day
            </p>
            <Link href="/search">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-secondary">
                Start Booking Now
                <ArrowLeft className="inline-block w-5 h-5 ms-2" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
