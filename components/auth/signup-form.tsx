"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff, Home, Info } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"
import { PhoneInput } from "@/components/ui/phone-input"
import { FileUpload } from "@/components/ui/file-upload"
import { DatePicker } from "@/components/ui/date-picker"
import { useLanguageStore } from "@/lib/stores/language-store"
import { Stepper } from "@/components/ui/stepper"

export function SignupForm({ className, ...props }: React.ComponentProps<"div">) {
  const router = useRouter()
  const { t } = useLanguageStore()
  const [selectedRole, setSelectedRole] = useState<string>("")
  const [showRoleSelection, setShowRoleSelection] = useState(true)
  const [currentStep, setCurrentStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Form data state
  const [formData, setFormData] = useState({
    // Common fields
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",

    // Promoteur fields
    fullName: "",
    structureName: "",
    structureType: "",
    activityCity: "",
    country: "",
    hasOrganizedTournaments: "",
    idDocument: null as File | null,
    certification: null as File | null,

    // Team fields
    teamName: "",
    teamLogo: null as File | null,
    city: "",
    captainFirstName: "",
    captainLastName: "",
    dateOfBirth: undefined as Date | undefined,
    numberOfPlayers: "",
    captainId: null as File | null,

    // Checkboxes
    playerAuthorization: false,
    acceptTerms: false,
  })

  // Handle role selection
  const handleRoleSelect = (role: string) => {
    setSelectedRole(role)
    setShowRoleSelection(false)
  }

  // Handle input changes
  const handleInputChange = (field: string, value: string | File | null | boolean | Date | undefined) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  // Prevent copy/paste on password fields
  const handlePasswordPaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Log form data for backend developer
    console.log("=== FORM SUBMISSION ===")
    console.log("Selected Role:", selectedRole)
    console.log("Form Data:", formData)
    console.log("======================")

    // Redirect based on role
    if (selectedRole === "PROMOTEUR") {
      router.push("/pending-approval")
    } else if (selectedRole === "EQUIPE") {
      router.push("/welcome")
    } else {
      router.push("/")
    }
  }

  // Formulaire des fans (USER)
  if (selectedRole === "USER") {
    return (
      <div className={cn("flex flex-col gap-6", className)} {...props}>
        <Card className="overflow-hidden p-0">
          <CardContent className="grid p-0 md:grid-cols-2">
            <form onSubmit={handleSubmit} className="p-6 md:p-8">
              <FieldGroup>
                <div className="flex flex-col items-center gap-2 text-center">
                  <h1 className="text-2xl font-bold">{t("auth", "createAccount")}</h1>
                  <p className="text-muted-foreground text-balance text-sm">{t("auth", "joinMessage")}</p>
                </div>
                <Field>
                  <FieldLabel htmlFor="email">{t("auth", "email")}</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                  />
                </Field>
                <Field className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="password">{t("auth", "password")}</FieldLabel>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={(e) => handleInputChange("password", e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-muted-foreground hover:text-foreground absolute right-3 top-1/2 -translate-y-1/2"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="confirm-password">{t("auth", "confirmPassword")}</FieldLabel>
                    <div className="relative">
                      <Input
                        id="confirm-password"
                        type={showConfirmPassword ? "text" : "password"}
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="text-muted-foreground hover:text-foreground absolute right-3 top-1/2 -translate-y-1/2"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </Field>
                </Field>
                <Field>
                  <Button type="submit" className="w-full">
                    {t("auth", "signUpButton")}
                  </Button>
                </Field>
                <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                  {t("auth", "orContinueWith")}
                </FieldSeparator>
                <Field className="grid grid-cols-3 gap-4">
                  {/* OAuth buttons */}
                  <Button variant="outline" type="button">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5">
                      <path
                        d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
                        fill="currentColor"
                      />
                    </svg>
                    <span className="sr-only">Sign up with Apple</span>
                  </Button>
                  <Button variant="outline" type="button">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5">
                      <path
                        d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                        fill="currentColor"
                      />
                    </svg>
                    <span className="sr-only">Sign up with Google</span>
                  </Button>
                  <Button variant="outline" type="button">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5">
                      <path
                        d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"
                        fill="currentColor"
                      />
                    </svg>
                    <span className="sr-only">Sign up with Meta</span>
                  </Button>
                </Field>
                <Field>
                  <Button type="button" variant="outline" asChild>
                    <Link href="/">
                      <Home className="mr-2 h-4 w-4" />
                      {t("auth", "backToHome")}
                    </Link>
                  </Button>
                </Field>
                <FieldDescription className="text-center">
                  {t("auth", "hasAccount")}{" "}
                  <Link href="/login" className="underline underline-offset-4">
                    {t("auth", "login")}
                  </Link>
                </FieldDescription>
              </FieldGroup>
            </form>
            <div className="bg-muted relative hidden md:block">
              <img
                src="/auth.jpg"
                alt="Abstract design"
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </CardContent>
        </Card>
        <FieldDescription className="px-6 text-center text-xs">
          {t("auth", "agreeToTerms")}{" "}
          <a href="#" className="underline underline-offset-4">
            {t("auth", "termsOfService")}
          </a>{" "}
          {t("auth", "and")}{" "}
          <a href="#" className="underline underline-offset-4">
            {t("auth", "privacyPolicy")}
          </a>
          .
        </FieldDescription>
      </div>
    )
  }

  // Multi-step pour PROMOTEUR
  if (selectedRole === "PROMOTEUR") {
    const steps = [t("auth", "personalInfo"), t("auth", "structure"), t("auth", "validation")]

    return (
      <div className={cn("flex flex-col gap-6", className)} {...props}>
        <Card className="overflow-hidden p-0">
          <CardContent className="grid p-0 md:grid-cols-2">
            <form onSubmit={handleSubmit} className="p-6 md:p-8">
              <FieldGroup>
                <div className="mb-4 flex flex-col items-center gap-2 text-center">
                  <h1 className="text-2xl font-bold">{t("auth", "createAccount")}</h1>
                  <p className="text-muted-foreground text-balance text-sm">{t("auth", "promoteur")}</p>
                </div>

                <Stepper steps={steps} currentStep={currentStep} className="mb-6" />

                {/* Step 1: Personal Info */}
                {currentStep === 1 && (
                  <>
                    <Field>
                      <FieldLabel htmlFor="fullName">{t("auth", "fullName")} *</FieldLabel>
                      <Input
                        id="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange("fullName", e.target.value)}
                        required
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="email">{t("auth", "email")} *</FieldLabel>
                      <Input
                        id="email"
                        type="email"
                        placeholder="m@example.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                      />
                    </Field>
                    <Field>
                      <div className="flex items-center gap-2">
                        <FieldLabel htmlFor="phone">{t("auth", "phone")} *</FieldLabel>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="text-muted-foreground h-4 w-4" />
                            </TooltipTrigger>
                            <TooltipContent>{t("auth", "phoneTooltip")}</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <PhoneInput
                        value={formData.phone}
                        onChange={(value) => handleInputChange("phone", value)}
                        required
                      />
                    </Field>
                    <Field className="grid grid-cols-2 gap-4">
                      <Field>
                        <FieldLabel htmlFor="password">{t("auth", "password")} *</FieldLabel>
                        <div className="relative">
                          <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            value={formData.password}
                            onChange={(e) => handleInputChange("password", e.target.value)}
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-muted-foreground hover:text-foreground absolute right-3 top-1/2 -translate-y-1/2"
                          >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="confirm-password">{t("auth", "confirmPassword")} *</FieldLabel>
                        <div className="relative">
                          <Input
                            id="confirm-password"
                            type={showConfirmPassword ? "text" : "password"}
                            value={formData.confirmPassword}
                            onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="text-muted-foreground hover:text-foreground absolute right-3 top-1/2 -translate-y-1/2"
                          >
                            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </Field>
                    </Field>
                  </>
                )}

                {/* Step 2: Structure */}
                {currentStep === 2 && (
                  <>
                    <Field>
                      <div className="flex items-center gap-2">
                        <FieldLabel htmlFor="structureName">{t("auth", "structureName")} *</FieldLabel>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="text-muted-foreground h-4 w-4" />
                            </TooltipTrigger>
                            <TooltipContent>{t("auth", "structureTooltip")}</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <Input
                        id="structureName"
                        type="text"
                        value={formData.structureName}
                        onChange={(e) => handleInputChange("structureName", e.target.value)}
                        required
                      />
                    </Field>
                    <Field>
                      <FieldLabel>{t("auth", "structureType")} *</FieldLabel>
                      <RadioGroup
                        value={formData.structureType}
                        onValueChange={(value) => handleInputChange("structureType", value)}
                        required
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="particular" id="particular" />
                          <Label htmlFor="particular">{t("auth", "particular")}</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="association" id="association" />
                          <Label htmlFor="association">{t("auth", "association")}</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="company" id="company" />
                          <Label htmlFor="company">{t("auth", "company")}</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="sportsClub" id="sportsClub" />
                          <Label htmlFor="sportsClub">{t("auth", "sportsClub")}</Label>
                        </div>
                      </RadioGroup>
                    </Field>
                    <Field className="grid grid-cols-2 gap-4">
                      <Field>
                        <div className="flex items-center gap-2">
                          <FieldLabel htmlFor="activityCity">{t("auth", "activityCity")} *</FieldLabel>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="text-muted-foreground h-4 w-4" />
                              </TooltipTrigger>
                              <TooltipContent>{t("auth", "cityTooltip")}</TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                        <Input
                          id="activityCity"
                          type="text"
                          value={formData.activityCity}
                          onChange={(e) => handleInputChange("activityCity", e.target.value)}
                          required
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="country">{t("auth", "country")} *</FieldLabel>
                        <Input
                          id="country"
                          type="text"
                          value={formData.country}
                          onChange={(e) => handleInputChange("country", e.target.value)}
                          required
                        />
                      </Field>
                    </Field>
                    <Field>
                      <FieldLabel>{t("auth", "hasOrganizedTournaments")} *</FieldLabel>
                      <RadioGroup
                        value={formData.hasOrganizedTournaments}
                        onValueChange={(value) => handleInputChange("hasOrganizedTournaments", value)}
                        required
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="yes" id="yes" />
                          <Label htmlFor="yes">{t("auth", "yes")}</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="no" id="no" />
                          <Label htmlFor="no">{t("auth", "no")}</Label>
                        </div>
                      </RadioGroup>
                    </Field>
                  </>
                )}

                {/* Step 3: Validation */}
                {currentStep === 3 && (
                  <>
                    <Field>
                      <div className="flex items-center gap-2">
                        <FieldLabel>{t("auth", "idDocument")} *</FieldLabel>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="text-muted-foreground h-4 w-4" />
                            </TooltipTrigger>
                            <TooltipContent>{t("auth", "idTooltip")}</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <FileUpload
                        value={formData.idDocument}
                        onChange={(file) => handleInputChange("idDocument", file)}
                        accept="image/*,.pdf"
                        label={t("auth", "uploadFile")}
                      />
                    </Field>
                    <Field>
                      <div className="flex items-center gap-2">
                        <FieldLabel>{t("auth", "certification")} *</FieldLabel>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="text-muted-foreground h-4 w-4" />
                            </TooltipTrigger>
                            <TooltipContent>{t("auth", "certificationTooltip")}</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <FileUpload
                        value={formData.certification}
                        onChange={(file) => handleInputChange("certification", file)}
                        accept="image/*,.pdf"
                        label={t("auth", "uploadFile")}
                      />
                    </Field>
                    <Field>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="acceptTerms"
                          checked={formData.acceptTerms}
                          onCheckedChange={(checked) => handleInputChange("acceptTerms", checked as boolean)}
                          required
                        />
                        <Label htmlFor="acceptTerms" className="text-sm">
                          {t("auth", "acceptTerms")} *
                        </Label>
                      </div>
                    </Field>
                  </>
                )}

                <div className="flex gap-2">
                  {currentStep > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="flex-1"
                    >
                      {t("auth", "previous")}
                    </Button>
                  )}
                  <Button
                    type={currentStep === 3 ? "submit" : "button"}
                    onClick={() => currentStep < 3 && setCurrentStep(currentStep + 1)}
                    className="flex-1"
                  >
                    {currentStep === 3 ? t("auth", "submitRequest") : t("auth", "next")}
                  </Button>
                </div>

                <Field>
                  <Button type="button" variant="outline" asChild>
                    <Link href="/">
                      <Home className="mr-2 h-4 w-4" />
                      {t("auth", "backToHome")}
                    </Link>
                  </Button>
                </Field>

                <FieldDescription className="text-center">
                  {t("auth", "hasAccount")}{" "}
                  <Link href="/login" className="underline underline-offset-4">
                    {t("auth", "login")}
                  </Link>
                </FieldDescription>
              </FieldGroup>
            </form>
            <div className="bg-muted relative hidden md:block">
              <img
                src="/signin.jpg"
                alt="Abstract design"
                className="absolute inset-0 h-full w-full "
              />
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Multi-step pour EQUIPE
  if (selectedRole === "EQUIPE") {
    const steps = [t("auth", "teamName"), t("auth", "captainInfo"), t("auth", "quickValidation")]

    return (
      <div className={cn("flex flex-col gap-4", className)} {...props}>
        <Card className="overflow-hidden p-0">
          <CardContent className="grid p-0 md:grid-cols-2">
            <form onSubmit={handleSubmit} className="p-4 md:p-6 max-h-screen overflow-y-auto">
              <FieldGroup className="gap-3">
                <div className="mb-4 flex flex-col items-center gap-2 text-center">
                  <h1 className="text-2xl font-bold">{t("auth", "createAccount")}</h1>
                  <p className="text-muted-foreground text-balance text-sm">{t("auth", "equipe")}</p>
                </div>

                <Stepper steps={steps} currentStep={currentStep} className="mb-6" />

                {/* Step 1: Team Info */}
                {currentStep === 1 && (
                  <>
                    <Field>
                      <FieldLabel htmlFor="teamName">{t("auth", "teamName")} *</FieldLabel>
                      <Input
                        id="teamName"
                        type="text"
                        value={formData.teamName}
                        onChange={(e) => handleInputChange("teamName", e.target.value)}
                        required
                      />
                    </Field>
                    <Field>
                      <div className="flex items-center gap-2">
                        <FieldLabel>{t("auth", "teamLogo")}</FieldLabel>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="text-muted-foreground h-4 w-4" />
                            </TooltipTrigger>
                            <TooltipContent>{t("auth", "teamLogoTooltip")}</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <FileUpload
                        value={formData.teamLogo}
                        onChange={(file) => handleInputChange("teamLogo", file)}
                        accept="image/*"
                        label={t("auth", "uploadFile")}
                      />
                    </Field>
                    <Field className="grid grid-cols-2 gap-4">
                      <Field>
                        <FieldLabel htmlFor="city">{t("auth", "city")} *</FieldLabel>
                        <Input
                          id="city"
                          type="text"
                          value={formData.city}
                          onChange={(e) => handleInputChange("city", e.target.value)}
                          required
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="country">{t("auth", "country")} *</FieldLabel>
                        <Input
                          id="country"
                          type="text"
                          value={formData.country}
                          onChange={(e) => handleInputChange("country", e.target.value)}
                          required
                        />
                      </Field>
                    </Field>
                  </>
                )}

                {/* Step 2: Capitaine Info */}
                {currentStep === 2 && (
                  <>
                    <Field className="grid grid-cols-2 gap-4">
                      <Field>
                        <FieldLabel htmlFor="captainFirstName">{t("auth", "captainFirstName")} *</FieldLabel>
                        <Input
                          id="captainFirstName"
                          type="text"
                          value={formData.captainFirstName}
                          onChange={(e) => handleInputChange("captainFirstName", e.target.value)}
                          required
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="captainLastName">{t("auth", "captainLastName")} *</FieldLabel>
                        <Input
                          id="captainLastName"
                          type="text"
                          value={formData.captainLastName}
                          onChange={(e) => handleInputChange("captainLastName", e.target.value)}
                          required
                        />
                      </Field>
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="email">{t("auth", "email")} *</FieldLabel>
                      <Input
                        id="email"
                        type="email"
                        placeholder="m@example.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="phone">{t("auth", "phone")} *</FieldLabel>
                      <PhoneInput
                        value={formData.phone}
                        onChange={(value) => handleInputChange("phone", value)}
                        required
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="dateOfBirth">{t("auth", "dateOfBirth")} *</FieldLabel>
                      <DatePicker
                        value={formData.dateOfBirth}
                        onChange={(date) => handleInputChange("dateOfBirth", date)}
                        placeholder={t("auth", "selectDate")}
                      />
                    </Field>
                    <Field className="grid grid-cols-2 gap-3">
                      <Field>
                        <FieldLabel htmlFor="password">{t("auth", "password")} *</FieldLabel>
                        <div className="relative">
                          <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            value={formData.password}
                            onChange={(e) => handleInputChange("password", e.target.value)}
                            onPaste={handlePasswordPaste}
                            onCopy={handlePasswordPaste}
                            required
                            className="text-sm"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-muted-foreground hover:text-foreground absolute right-2 top-1/2 -translate-y-1/2"
                          >
                            {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="confirm-password">{t("auth", "confirmPassword")} *</FieldLabel>
                        <div className="relative">
                          <Input
                            id="confirm-password"
                            type={showConfirmPassword ? "text" : "password"}
                            value={formData.confirmPassword}
                            onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                            onPaste={handlePasswordPaste}
                            onCopy={handlePasswordPaste}
                            required
                            className="text-sm"
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="text-muted-foreground hover:text-foreground absolute right-2 top-1/2 -translate-y-1/2"
                          >
                            {showConfirmPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                      </Field>
                    </Field>
                  </>
                )}

                {/* Step 3: Validation */}
                {currentStep === 3 && (
                  <>
                    <Field>
                      <div className="flex items-center gap-2">
                        <FieldLabel>{t("auth", "numberOfPlayers")} *</FieldLabel>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="text-muted-foreground h-4 w-4" />
                            </TooltipTrigger>
                            <TooltipContent>{t("auth", "playersTooltip")}</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <RadioGroup
                        value={formData.numberOfPlayers}
                        onValueChange={(value) => handleInputChange("numberOfPlayers", value)}
                        required
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="4-6" id="4-6" />
                          <Label htmlFor="4-6">{t("auth", "players4to6")}</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="7-10" id="7-10" />
                          <Label htmlFor="7-10">{t("auth", "players7to10")}</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="10+" id="10+" />
                          <Label htmlFor="10+">{t("auth", "playersMore10")}</Label>
                        </div>
                      </RadioGroup>
                    </Field>
                    <Field>
                      <div className="flex items-center gap-2">
                        <FieldLabel>{t("auth", "captainId")} *</FieldLabel>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Info className="text-muted-foreground h-4 w-4" />
                            </TooltipTrigger>
                            <TooltipContent>{t("auth", "captainIdTooltip")}</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      <FileUpload
                        value={formData.captainId}
                        onChange={(file) => handleInputChange("captainId", file)}
                        accept="image/*,.pdf"
                        label={t("auth", "uploadFile")}
                      />
                    </Field>
                    <Field>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="playerAuthorization"
                          checked={formData.playerAuthorization}
                          onCheckedChange={(checked) => handleInputChange("playerAuthorization", checked as boolean)}
                          required
                        />
                        <Label htmlFor="playerAuthorization" className="text-sm">
                          {t("auth", "playerAuthorization")} *
                        </Label>
                      </div>
                    </Field>
                    <Field>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="acceptTerms"
                          checked={formData.acceptTerms}
                          onCheckedChange={(checked) => handleInputChange("acceptTerms", checked as boolean)}
                          required
                        />
                        <Label htmlFor="acceptTerms" className="text-sm">
                          {t("auth", "acceptTerms")} *
                        </Label>
                      </div>
                    </Field>
                  </>
                )}

                <div className="flex gap-2">
                  {currentStep > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="flex-1"
                    >
                      {t("auth", "previous")}
                    </Button>
                  )}
                  <Button
                    type={currentStep === 3 ? "submit" : "button"}
                    onClick={() => currentStep < 3 && setCurrentStep(currentStep + 1)}
                    className="flex-1"
                  >
                    {currentStep === 3 ? t("auth", "createTeamAccount") : t("auth", "next")}
                  </Button>
                </div>

                <Field>
                  <Button type="button" variant="outline" asChild>
                    <Link href="/">
                      <Home className="mr-2 h-4 w-4" />
                      {t("auth", "backToHome")}
                    </Link>
                  </Button>
                </Field>

                <FieldDescription className="text-center">
                  {t("auth", "hasAccount")}{" "}
                  <Link href="/login" className="underline underline-offset-4">
                    {t("auth", "login")}
                  </Link>
                </FieldDescription>
              </FieldGroup>
            </form>
            <div className="bg-muted relative hidden md:block">
              <img
                src="/signin.jpg"
                alt="Abstract design"
                className="absolute inset-0 h-full w-full "
              />
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Role selection screen
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="p-6 md:p-8">
          <FieldGroup>
            <div className="flex flex-col items-center gap-2 text-center">
              <h1 className="text-2xl font-bold">{t("auth", "createAccount")}</h1>
              <p className="text-muted-foreground text-balance">{t("auth", "selectRole")}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <button
                type="button"
                onClick={() => handleRoleSelect("PROMOTEUR")}
                className="flex flex-col items-center gap-3 rounded-lg border-2 border-muted p-6 transition-all hover:border-primary hover:bg-accent"
              >
                <div className="rounded-full bg-primary/10 p-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="h-8 w-8 text-primary"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-3.044 0"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold">{t("auth", "promoteur")}</h3>
                  <p className="text-xs text-muted-foreground mt-1">Organisez des tournois</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleRoleSelect("EQUIPE")}
                className="flex flex-col items-center gap-3 rounded-lg border-2 border-muted p-6 transition-all hover:border-primary hover:bg-accent"
              >
                <div className="rounded-full bg-primary/10 p-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="h-8 w-8 text-primary"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold">{t("auth", "equipe")}</h3>
                  <p className="text-xs text-muted-foreground mt-1">Participez aux compétitions</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleRoleSelect("USER")}
                className="flex flex-col items-center gap-3 rounded-lg border-2 border-muted p-6 transition-all hover:border-primary hover:bg-accent"
              >
                <div className="rounded-full bg-primary/10 p-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="h-8 w-8 text-primary"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold">{t("auth", "user")}</h3>
                  <p className="text-xs text-muted-foreground mt-1">Suivez les tournois</p>
                </div>
              </button>
            </div>

            <Field>
              <Button type="button" variant="outline" asChild>
                <Link href="/">
                  <Home className="mr-2 h-4 w-4" />
                  {t("auth", "backToHome")}
                </Link>
              </Button>
            </Field>

            <FieldDescription className="text-center">
              {t("auth", "hasAccount")}{" "}
              <Link href="/login" className="underline underline-offset-4">
                {t("auth", "login")}
              </Link>
            </FieldDescription>
          </FieldGroup>
        </CardContent>
      </Card>
    </div>
  )
}
