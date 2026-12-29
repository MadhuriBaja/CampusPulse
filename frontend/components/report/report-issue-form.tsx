"use client"

import { useState, type ChangeEvent, type FormEvent } from "react"
import Link from "next/link"
import { CheckCircle2, ImagePlus, Loader2, X } from "lucide-react"
import { toast } from "sonner"
import { OptionSelect } from "@/components/common/option-select"
import { CATEGORY_ICONS } from "@/components/issues/issue-badges"
import { useSession } from "@/components/providers/app-providers"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { refreshAllIssueData } from "@/hooks/use-issues"
import { createIssue } from "@/lib/api/issue-service"
import { BUILDINGS, CATEGORY_LABELS, PRIORITY_LABELS, toOptions } from "@/lib/constants"
import type { Issue, IssueCategory, IssuePriority } from "@/lib/types"
import { cn } from "@/lib/utils"

const MAX_IMAGE_BYTES = 2 * 1024 * 1024
const PRIORITY_HINTS: Record<IssuePriority, string> = {
  LOW: "Minor inconvenience",
  MEDIUM: "Affects daily use",
  HIGH: "Blocks classes or work",
  CRITICAL: "Safety risk",
}

interface FormValues {
  title: string
  description: string
  category: IssueCategory | ""
  priority: IssuePriority
  building: string
  location: string
  isAnonymous: boolean
  imageUrl: string | null
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const INITIAL_VALUES: FormValues = {
  title: "",
  description: "",
  category: "",
  priority: "MEDIUM",
  building: "",
  location: "",
  isAnonymous: false,
  imageUrl: null,
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (values.title.trim().length < 8) errors.title = "Title should be at least 8 characters."
  if (values.title.length > 100) errors.title = "Title should be at most 100 characters."
  if (values.description.trim().length < 20) errors.description = "Please describe the issue in at least 20 characters."
  if (!values.category) errors.category = "Choose a category."
  if (!values.building) errors.building = "Choose a building."
  if (values.location.trim().length < 2) errors.location = "Add a room number or landmark."
  return errors
}

export function ReportIssueForm() {
  const { user } = useSession()
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [created, setCreated] = useState<Issue | null>(null)

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((previous) => ({ ...previous, [key]: value }))
    if (errors[key]) setErrors((previous) => ({ ...previous, [key]: undefined }))
  }

  const handleImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) return
    if (!file.type.startsWith("image/")) return toast.error("Please choose an image file.")
    if (file.size > MAX_IMAGE_BYTES) return toast.error("Image must be smaller than 2 MB.")
    const reader = new FileReader()
    reader.onload = () => update("imageUrl", reader.result as string)
    reader.readAsDataURL(file)
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      toast.error("Please fix the highlighted fields.")
      return
    }
    setIsSubmitting(true)
    try {
      const issue = await createIssue({
        title: values.title.trim(),
        description: values.description.trim(),
        category: values.category as IssueCategory,
        priority: values.priority,
        building: values.building,
        location: values.location.trim(),
        reporterName: user.name,
        reporterEmail: user.email,
        isAnonymous: values.isAnonymous,
        imageUrl: values.imageUrl,
      })
      await refreshAllIssueData()
      setCreated(issue)
      toast.success(`Issue ${issue.ticketNo} reported`)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not submit the issue.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (created) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border bg-card p-10 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <h2 className="text-2xl font-bold">Thanks — your issue is logged</h2>
        <p className="max-w-md leading-relaxed text-muted-foreground">
          Ticket <span className="font-mono font-semibold text-foreground">{created.ticketNo}</span> has been sent to
          the facility team. You will see status updates on the issue page.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button nativeButton={false} render={<Link href={`/issues/${created.id}`} />}>Track this issue</Button>
          <Button
            variant="outline"
            onClick={() => {
              setValues(INITIAL_VALUES)
              setCreated(null)
            }}
          >
            Report another
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8 rounded-xl border bg-card p-6 md:p-8">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-semibold">What kind of issue is it?</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-invalid={!!errors.category}>
          {toOptions(CATEGORY_LABELS).map((option) => {
            const Icon = CATEGORY_ICONS[option.value]
            const selected = values.category === option.value
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => update("category", option.value)}
                className={cn(
                  "flex flex-col items-start gap-2 rounded-lg border p-3 text-left text-sm font-medium transition-colors hover:border-primary/50",
                  selected && "border-primary bg-accent text-accent-foreground",
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {option.label}
              </button>
            )
          })}
        </div>
        {errors.category && <p className="text-sm text-destructive">{errors.category}</p>}
      </fieldset>

      <div className="flex flex-col gap-2">
        <Label htmlFor="title">Short title</Label>
        <Input
          id="title"
          value={values.title}
          onChange={(event) => update("title", event.target.value)}
          placeholder="e.g. Projector not working in Room 204"
          maxLength={100}
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? "title-error" : undefined}
          className="h-10"
        />
        {errors.title && (
          <p id="title-error" className="text-sm text-destructive">
            {errors.title}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={values.description}
          onChange={(event) => update("description", event.target.value)}
          placeholder="What happened, since when, and how it affects you."
          rows={5}
          maxLength={1000}
          aria-invalid={!!errors.description}
          aria-describedby="description-hint"
        />
        <p id="description-hint" className={cn("text-sm", errors.description ? "text-destructive" : "text-muted-foreground")}>
          {errors.description ?? `${values.description.length}/1000 characters`}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="building">Building</Label>
          <OptionSelect
            id="building"
            value={values.building}
            onChange={(value) => update("building", value)}
            options={BUILDINGS.map((building) => ({ value: building, label: building }))}
            placeholder="Select building"
            invalid={!!errors.building}
          />
          {errors.building && <p className="text-sm text-destructive">{errors.building}</p>}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="location">Room or landmark</Label>
          <Input
            id="location"
            value={values.location}
            onChange={(event) => update("location", event.target.value)}
            placeholder="e.g. Room 204, 2nd floor"
            maxLength={80}
            aria-invalid={!!errors.location}
            className="h-10"
          />
          {errors.location && <p className="text-sm text-destructive">{errors.location}</p>}
        </div>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-semibold">How urgent is it?</legend>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4" role="radiogroup">
          {toOptions(PRIORITY_LABELS).map((option) => {
            const selected = values.priority === option.value
            const isCritical = option.value === "CRITICAL"
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => update("priority", option.value)}
                className={cn(
                  "flex flex-col items-start gap-0.5 rounded-lg border p-3 text-left transition-colors hover:border-primary/50",
                  selected && !isCritical && "border-primary bg-accent text-accent-foreground",
                  selected && isCritical && "border-destructive bg-destructive/10 text-destructive",
                )}
              >
                <span className="text-sm font-semibold">{option.label}</span>
                <span className="text-xs opacity-80">{PRIORITY_HINTS[option.value]}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold">Photo (optional)</span>
        {values.imageUrl ? (
          <div className="relative w-fit">
            <img
              src={values.imageUrl}
              alt="Preview of the attached issue photo"
              className="h-40 w-auto rounded-lg border object-cover"
            />
            <Button
              type="button"
              size="icon-sm"
              variant="secondary"
              className="absolute top-2 right-2"
              onClick={() => update("imageUrl", null)}
              aria-label="Remove photo"
            >
              <X aria-hidden="true" />
            </Button>
          </div>
        ) : (
          <label
            htmlFor="photo"
            className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:bg-muted/50 focus-within:ring-3 focus-within:ring-ring/50"
          >
            <ImagePlus className="size-6" aria-hidden="true" />
            <span>
              <span className="font-semibold text-primary">Upload a photo</span> — PNG or JPG, up to 2 MB
            </span>
            <input id="photo" type="file" accept="image/*" onChange={handleImage} className="sr-only" />
          </label>
        )}
      </div>

      <label className="flex items-start gap-3 rounded-lg bg-muted p-4 text-sm">
        <input
          type="checkbox"
          checked={values.isAnonymous}
          onChange={(event) => update("isAnonymous", event.target.checked)}
          className="mt-0.5 size-4 accent-primary"
        />
        <span className="flex flex-col gap-0.5">
          <span className="font-medium">Report anonymously</span>
          <span className="text-muted-foreground">Your name is hidden from other students. Admins can still contact you.</span>
        </span>
      </label>

      <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Reporting as <span className="font-medium text-foreground">{user.name}</span>
        </p>
        <Button type="submit" size="lg" className="h-11 px-6" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="animate-spin" aria-hidden="true" />}
          {isSubmitting ? "Submitting..." : "Submit issue"}
        </Button>
      </div>
    </form>
  )
}
