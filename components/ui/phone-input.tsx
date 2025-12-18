"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

const countries = [
  { code: "+229", name: "Bénin", flag: "🇧🇯" },
  { code: "+33", name: "France", flag: "🇫🇷" },
  { code: "+1", name: "USA/Canada", flag: "🇺🇸" },
  { code: "+44", name: "UK", flag: "🇬🇧" },
  { code: "+225", name: "Côte d'Ivoire", flag: "🇨🇮" },
  { code: "+221", name: "Sénégal", flag: "🇸🇳" },
  { code: "+226", name: "Burkina Faso", flag: "🇧🇫" },
  { code: "+227", name: "Niger", flag: "🇳🇪" },
  { code: "+228", name: "Togo", flag: "🇹🇬" },
]

interface PhoneInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value?: string
  onChange?: (value: string) => void
  defaultCountryCode?: string
}

export function PhoneInput({
  value = "",
  onChange,
  defaultCountryCode = "+229",
  className,
  ...props
}: PhoneInputProps) {
  const [countryCode, setCountryCode] = React.useState(defaultCountryCode)
  const [phoneNumber, setPhoneNumber] = React.useState("")

  React.useEffect(() => {
    if (value) {
      const country = countries.find((c) => value.startsWith(c.code))
      if (country) {
        setCountryCode(country.code)
        setPhoneNumber(value.slice(country.code.length).trim())
      }
    }
  }, [value])

  const handlePhoneChange = (newPhone: string) => {
    setPhoneNumber(newPhone)
    onChange?.(`${countryCode} ${newPhone}`)
  }

  const handleCountryChange = (newCode: string) => {
    setCountryCode(newCode)
    onChange?.(`${newCode} ${phoneNumber}`)
  }

  return (
    <div className={cn("flex gap-2", className)}>
      <Select value={countryCode} onValueChange={handleCountryChange}>
        <SelectTrigger className="w-[140px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {countries.map((country) => (
              <SelectItem key={country.code} value={country.code}>
                <span className="flex items-center gap-2">
                  <span>{country.flag}</span>
                  <span>{country.code}</span>
                </span>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <Input
        type="tel"
        value={phoneNumber}
        onChange={(e) => handlePhoneChange(e.target.value)}
        placeholder="XX XX XX XX"
        className="flex-1"
        {...props}
      />
    </div>
  )
}
