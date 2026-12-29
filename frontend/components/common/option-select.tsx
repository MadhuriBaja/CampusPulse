"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

interface Option {
  value: string
  label: string
}

interface OptionSelectProps {
  id?: string
  value: string
  onChange: (value: string) => void
  options: Option[]
  placeholder?: string
  ariaLabel?: string
  className?: string
  invalid?: boolean
  disabled?: boolean
}

export function OptionSelect({
  id,
  value,
  onChange,
  options,
  placeholder = "Select",
  ariaLabel,
  className,
  invalid,
  disabled,
}: OptionSelectProps) {
  return (
    <Select
      items={options}
      value={value || null}
      onValueChange={(next) => onChange((next as string | null) ?? "")}
      disabled={disabled}
    >
      <SelectTrigger
        id={id}
        aria-label={ariaLabel}
        aria-invalid={invalid || undefined}
        className={cn("h-10 w-full bg-card", className)}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
