import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Ime mora imati najmanje 2 karaktera.").max(80),
  email: z.string().trim().toLowerCase().email("Unesite validnu email adresu."),
  password: z.string().min(8, "Lozinka mora imati najmanje 8 karaktera.").max(200),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Unesite validnu email adresu."),
  password: z.string().min(1, "Unesite lozinku."),
});

export const postSchema = z.object({
  title: z.string().trim().min(3, "Naslov mora imati najmanje 3 karaktera.").max(150),
  body: z.string().trim().min(1, "Objava ne može biti prazna.").max(10_000),
});

export const commentSchema = z.object({
  body: z.string().trim().min(1, "Komentar ne može biti prazan.").max(3_000),
});

export const pollSchema = z.object({
  question: z.string().trim().min(3, "Pitanje mora imati najmanje 3 karaktera.").max(300),
  allowMultiple: z.boolean(),
  options: z
    .array(z.string().trim().min(1).max(150))
    .min(2, "Dodajte najmanje 2 opcije.")
    .max(10, "Anketa može imati najviše 10 opcija."),
});

export const announcementSchema = z.object({
  title: z.string().trim().min(3, "Naslov mora imati najmanje 3 karaktera.").max(150),
  body: z.string().trim().min(1, "Obaveštenje ne može biti prazno.").max(10_000),
});

export const lostFoundItemSchema = z.object({
  type: z.enum(["LOST", "FOUND"]),
  title: z.string().trim().min(3, "Naslov mora imati najmanje 3 karaktera.").max(150),
  description: z.string().trim().min(1, "Opis ne može biti prazan.").max(3_000),
});

export const lostFoundCommentSchema = z.object({
  body: z.string().trim().min(1, "Komentar ne može biti prazan.").max(3_000),
});

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
