"use client"

import { useEffect, useRef, useState } from "react"
import { Search } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cities, propertyTypes, usePropertyFilters, type ListingType } from "@/components/property-context"

const tabs: ListingType[] = ["Buy", "Rent", "Commercial"]

export function Hero() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { listingType, city, propertyType, setListingType, setCity, setPropertyType } =
    usePropertyFilters()

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200)
    return () => clearTimeout(timer)
  }, [])

  const handleSearch = () => {
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section ref={ref} className="relative h-[100vh] min-h-[620px] flex flex-col justify-end overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80"
          alt="Contemporary residential apartment building against a clear sky"
          className={`h-full w-full object-cover object-center transition-transform duration-[2s] ease-out ${
            visible ? "scale-100" : "scale-110"
          }`}
        />
        <div className="absolute inset-0 bg-foreground/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 pb-10 md:px-12 lg:px-20 md:pb-14">
        <div className="max-w-5xl">
          <div
            className={`overflow-hidden mb-4 transition-all duration-1000 delay-500 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <p className="text-[11px] tracking-[0.3em] uppercase text-background/50">
              Homes across Mumbai, Bangalore, Pune, Delhi & more
            </p>
          </div>

          <div
            className={`transition-all duration-1000 delay-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h1 className="text-[clamp(2.1rem,5vw,4.2rem)] font-extralight leading-[1.05] tracking-[-0.03em] text-background text-balance">
              Find a place
              <br className="hidden md:block" />
              you will be proud
              <br className="hidden md:block" />
              to call home
            </h1>
          </div>
        </div>

        {/* Search card — 99acres-inspired */}
        <div
          className={`mt-8 md:mt-10 max-w-4xl transition-all duration-1000 delay-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div
            className="inline-flex gap-1 p-1 rounded-full bg-background/10 backdrop-blur-xl border border-background/20 shadow-[0_8px_32px_rgba(0,0,0,0.25)]"
            role="tablist"
            aria-label="Listing type"
          >
            {tabs.map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={listingType === tab}
                onClick={() => setListingType(tab)}
                className={`px-6 py-2.5 rounded-full text-[11px] tracking-[0.15em] uppercase transition-all duration-300 ${
                  listingType === tab
                    ? "bg-background/90 text-foreground shadow-sm"
                    : "text-background/70 hover:text-background hover:bg-background/10"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-3 flex flex-col md:flex-row md:items-stretch gap-2 rounded-3xl md:rounded-full bg-background/10 backdrop-blur-xl border border-background/20 shadow-[0_8px_32px_rgba(0,0,0,0.25)] p-2">
            <SelectField
              label="Location"
              value={city}
              onChange={setCity}
              options={cities as unknown as string[]}
            />
            <div className="hidden md:block w-px my-2 bg-background/20" />
            <SelectField
              label="Property Type"
              value={propertyType}
              onChange={setPropertyType}
              options={propertyTypes as unknown as string[]}
            />
            <button
              onClick={handleSearch}
              className="flex items-center justify-center gap-2 rounded-2xl md:rounded-full bg-background/90 text-foreground px-8 py-4 text-[11px] tracking-[0.2em] uppercase hover:bg-background transition-colors duration-300"
            >
              <Search className="h-3.5 w-3.5" />
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: string[]
}) {
  return (
    <div className="relative flex-1 flex flex-col gap-1 px-4 md:px-6 py-2 md:py-3 rounded-full transition-colors duration-300 hover:bg-background/10">
      <span className="text-[10px] tracking-[0.2em] uppercase text-background/50">{label}</span>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="h-auto min-h-[2.5rem] border-0 bg-transparent p-0 text-left shadow-none focus:ring-0 focus:ring-offset-0 rounded-none text-sm font-light text-background data-[placeholder]:text-background [&>span]:truncate [&>svg]:h-3.5 [&>svg]:w-3.5 [&>svg]:text-background/60">
          <SelectValue placeholder={value} />
        </SelectTrigger>
        <SelectContent className="min-w-[220px] rounded-2xl border border-white/20 bg-white/10 backdrop-blur-2xl text-background shadow-[0_20px_50px_rgba(15,23,42,0.35)]">
          {options.map((opt) => (
            <SelectItem
              key={opt}
              value={opt}
              className="rounded-xl py-2.5 pl-3 pr-2 text-sm text-background/90 data-[highlighted]:bg-white/15 data-[highlighted]:text-background data-[state=checked]:bg-white/10 data-[state=checked]:text-background"
            >
              {opt}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
