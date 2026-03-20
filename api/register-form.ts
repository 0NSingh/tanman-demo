"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from 'zod';

const FormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone is required").refine((val) => !isNaN(Number(val)) && val.length >= 10, "Invalid phone number"),
});

type FormState = {
  success?: string;
  errors?: {
    name?: string[];
    email?: string[];
    phone?: string[];
  };
};

export async function saveUser(prevState: FormState, formData: FormData): Promise<FormState> {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    
    const result = FormSchema.safeParse({ name, email, phone });
    
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      return {
        errors: {
          name: fieldErrors.name,
          email: fieldErrors.email,
          phone: fieldErrors.phone,
        }
      };
    }
    
    await prisma.user.create({
      data: {
        name: result.data.name,
        email: result.data.email,
        phone: Number(result.data.phone)
      },
    });
    revalidatePath("/");
    redirect("/");
  }
