"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export type ListingType = "Buy" | "Rent" | "Commercial"

export const cities = [
  "All Cities",
  "Mumbai",
  "Bangalore",
  "Pune",
  "Delhi NCR",
  "Hyderabad",
  "Chennai",
] as const

export const propertyTypes = [
  "All Types",
  "Apartment",
  "Villa",
  "Bungalow",
  "Commercial",
] as const

type PropertyFilters = {
  listingType: ListingType
  city: string
  propertyType: string
  setListingType: (v: ListingType) => void
  setCity: (v: string) => void
  setPropertyType: (v: string) => void
}

const PropertyContext = createContext<PropertyFilters | null>(null)

export function PropertyProvider({ children }: { children: ReactNode }) {
  const [listingType, setListingType] = useState<ListingType>("Buy")
  const [city, setCity] = useState<string>("All Cities")
  const [propertyType, setPropertyType] = useState<string>("All Types")

  return (
    <PropertyContext.Provider
      value={{ listingType, city, propertyType, setListingType, setCity, setPropertyType }}
    >
      {children}
    </PropertyContext.Provider>
  )
}

export function usePropertyFilters() {
  const ctx = useContext(PropertyContext)
  if (!ctx) throw new Error("usePropertyFilters must be used within PropertyProvider")
  return ctx
}
