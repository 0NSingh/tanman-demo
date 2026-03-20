"use client";

import { useActionState, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";

type FormState = {
  success?: string;
  errors?: {
    name?: string[];
    email?: string[];
    phone?: string[];
  };
};

const initialState: FormState = {};

function RegisterForm({ submit }: { submit: (prevState: FormState, formData: FormData) => Promise<FormState> }) {
  const [state, formAction] = useActionState(submit, initialState);
  const [localErrors, setLocalErrors] = useState<{name?: string, email?: string, phone?: string}>({});

  const validate = (formData: FormData): boolean => {
    const errors: {name?: string, email?: string, phone?: string} = {};
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;

    if (!name || name.trim().length === 0) {
      errors.name = "Name is required";
    }
    if (!email || !email.includes("@")) {
      errors.email = "Valid email is required";
    }
    if (!phone || phone.length !== 10) {
      errors.phone = "Phone must be exactly 10 digits";
    }

    setLocalErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const formData = new FormData(e.currentTarget);
    if (!validate(formData)) {
      e.preventDefault();
    }
  };

  if (state?.success) {
    return (
      <div className="w-full">
        <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center animate-bounce-in">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600 animate-check" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-green-800 mb-2">Registration Successful!</h3>
          <p className="text-green-600">{state.success}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Contact Us</h2>
      <form action={formAction} onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Name</label>
          <input
            type="text"
            name="name"
            id="name"
            className={`w-full px-4 py-3 bg-gray-100 border rounded-xl focus:bg-white focus:border-gray-300 focus:ring-2 focus:ring-gray-200 transition-all outline-none text-blue-600 ${(state.errors?.name || localErrors.name) ? "border-red-500" : "border-transparent"}`}
            placeholder="Full name"
          />
          {(state.errors?.name?.[0] || localErrors.name) && (
            <p className="bg-red-50 border border-red-200 text-red-600 text-sm mt-1 p-2 rounded-lg font-medium">{(state.errors?.name?.[0] || localErrors.name)}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            className={`w-full px-4 py-3 bg-gray-100 border rounded-xl focus:bg-white focus:border-gray-300 focus:ring-2 focus:ring-gray-200 transition-all outline-none text-blue-600 ${(state.errors?.email || localErrors.email) ? "border-red-500" : "border-transparent"}`}
            placeholder="Email address"
          />
          {(state.errors?.email?.[0] || localErrors.email) && (
            <p className="bg-red-50 border border-red-200 text-red-600 text-sm mt-1 p-2 rounded-lg font-medium">{(state.errors?.email?.[0] || localErrors.email)}</p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
          <input
            name="phone"
            id="phone"
            type="tel"
            maxLength={10}
            className={`w-full px-4 py-3 bg-gray-100 border rounded-xl focus:bg-white focus:border-gray-300 focus:ring-2 focus:ring-gray-200 transition-all outline-none text-blue-600 ${(state.errors?.phone || localErrors.phone) ? "border-red-500" : "border-transparent"}`}
            placeholder="Phone number"
          />
          {(state.errors?.phone?.[0] || localErrors.phone) && (
            <p className="bg-red-50 border border-red-200 text-red-600 text-sm mt-1 p-2 rounded-lg font-medium">{(state.errors?.phone?.[0] || localErrors.phone)}</p>
          )}
        </div>
        <SubmitButton />
      </form>
    </div>
  );
}

export default RegisterForm;

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-gray-900 text-white font-medium px-6 py-3 rounded-xl hover:bg-gray-800 transition-colors mt-2"
    >
      {pending ? (
        <span className="flex items-center justify-center gap-2">
          Submitting <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
        </span>
      ) : (
        "Continue"
      )}
    </button>
  );
}
