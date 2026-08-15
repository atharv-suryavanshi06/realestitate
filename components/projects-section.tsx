"use client"

import { useState, useMemo } from "react"
import { ArrowUpRight, MapPin } from "lucide-react"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { properties, type Property } from "@/lib/properties"
import { usePropertyFilters } from "@/components/property-context"

function PropertyCard({ property, index }: { property: Property; index: number }) {
  const [hovered, setHovered] = useState(false)
  const { ref, isVisible } = useScrollReveal(0.1)

  return (
    <div
      ref={ref}
      className={`bg-background group cursor-pointer overflow-hidden rounded-[14px] transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${(index % 2) * 150}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden">
        <img
          src={property.image || "/placeholder.svg"}
          alt={`${property.title} - ${property.type} in ${property.locality}, ${property.city}`}
          className={`w-full aspect-[5/4] object-cover transition-all duration-[800ms] ease-out ${
            hovered ? "scale-[1.04]" : "scale-100"
          }`}
        />
        <span className="absolute top-3 left-3 bg-background/95 backdrop-blur-sm px-2.5 py-1 text-[9px] tracking-[0.15em] uppercase text-foreground">
          {property.listing === "Commercial" ? "For Lease" : `For ${property.listing}`}
        </span>
      </div>
      <div className="p-4 md:p-5 flex items-start justify-between">
        <div className="flex items-start gap-3">
          <span className="text-[10px] tracking-[0.15em] text-muted-foreground/50 mt-1.5 tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-base md:text-lg font-light tracking-tight text-foreground mb-1.5">
              {property.title}
            </h3>
            <p className="flex items-center gap-1.5 text-[10px] tracking-[0.1em] uppercase text-muted-foreground mb-2.5">
              <MapPin className="h-3 w-3" />
              {property.locality} / {property.city}
            </p>
            <p className="text-[10px] tracking-[0.12em] uppercase text-muted-foreground/70">
              {property.config} — {property.area}
            </p>
            <p className="text-base font-light tracking-tight text-foreground mt-2.5">
              {property.price}
            </p>
          </div>
        </div>
        <ArrowUpRight
          className={`h-4 w-4 text-muted-foreground/40 transition-all duration-300 mt-1.5 ${
            hovered ? "translate-x-0.5 -translate-y-0.5 text-foreground" : ""
          }`}
        />
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const { ref, isVisible } = useScrollReveal(0.05)
  const { listingType, city, propertyType } = usePropertyFilters()

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      const matchListing =
        listingType === "Commercial"
          ? p.listing === "Commercial"
          : p.listing === listingType
      const matchCity = city === "All Cities" || p.city === city
      const matchType = propertyType === "All Types" || p.type === propertyType
      return matchListing && matchCity && matchType
    })
  }, [listingType, city, propertyType])

  return (
    <section id="properties" className="px-6 py-28 md:px-12 lg:px-20 md:py-36">
      <div
        ref={ref}
        className={`flex flex-col md:flex-row md:items-end justify-between mb-20 pb-6 border-b border-border transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground mb-3">
            {listingType === "Rent"
              ? "Available to Rent"
              : listingType === "Commercial"
                ? "Commercial Spaces"
                : "Available to Buy"}
            {city !== "All Cities" ? ` — ${city}` : ""}
          </p>
          <h2 className="text-3xl md:text-[2.75rem] font-extralight tracking-tight text-foreground">
            Listings
          </h2>
        </div>
        <span className="text-[11px] tracking-[0.15em] text-muted-foreground/50 mt-4 md:mt-0">
          ({String(filtered.length).padStart(2, "0")}) Properties
        </span>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5 xl:gap-6">
          {filtered.map((property, index) => (
            <PropertyCard key={property.title} property={property} index={index} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <p className="text-sm text-muted-foreground tracking-wide">
            No properties match your selection. Try a different location or type.
          </p>
        </div>
      )}
    </section>
  )
}
