import { z } from "zod"

export const subjects = ["Internship opportunity", "Full-time opportunity", "Project collaboration", "General enquiry"]
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100),
  email: z.string().trim().max(254).email("Enter a valid email address"),
  subject: z.string().refine(value => subjects.includes(value), "Choose a subject"),
  message: z.string().trim().min(1, "Enter a message").max(2000),
})
export type ContactData = z.infer<typeof contactSchema>
