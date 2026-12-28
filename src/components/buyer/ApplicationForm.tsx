"use client";

import { useState } from "react";
import { toast } from "sonner";
import { SubmitButton } from "@/components/auth/FormButtons";
import FormField from "@/components/auth/FormField";
import FormMessage from "@/components/auth/FormMessage";
import HangingTag from "@/components/auth/HangingTag";
import ImageField from "@/components/auth/ImageField";
import TextAreaField from "@/components/auth/TextAreaField";
import { api, ApiError } from "@/lib/api";
import { uploadPhoto } from "@/lib/upload";
import { checkPhoto, type FormErrors } from "@/lib/validation";

const steps = [
  { title: "Tell us about your shop", text: "A name and what you want to sell." },
  { title: "Show who you are", text: "A photo of your NID or trade license." },
  { title: "Wait for the answer", text: "An admin checks it, then you can sell." },
];

type ApplicationFormProps = { isBusy: boolean; onSent: () => void };

export default function ApplicationForm({ isBusy, onSent }: ApplicationFormProps) {
  const [businessName, setBusinessName] = useState("");
  const [businessDescription, setBusinessDescription] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const checkForm = () => {
    const newErrors: FormErrors = {};
    if (businessName.trim().length < 3) {
      newErrors.businessName = "Use at least 3 letters";
    }
    if (businessDescription.trim().length < 20) {
      newErrors.businessDescription = "Use at least 20 letters";
    }
    if (!photo) newErrors.nidOrDocument = "Add a photo of your document";
    else {
      const photoError = checkPhoto(photo);
      if (photoError) newErrors.nidOrDocument = photoError;
    }
    return newErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    const newErrors = checkForm();
    setErrors(newErrors);
    if (!photo || Object.keys(newErrors).length > 0) return;

    setIsLoading(true);

    // 1. Upload the document.
    const upload = await uploadPhoto(photo);
    if (upload.error) {
      setErrors({ nidOrDocument: upload.error });
      setIsLoading(false);
      return;
    }

    // 2. Send the application.
    await api("/seller-applications", {
      method: "POST",
      body: { businessName, businessDescription, nidOrDocument: upload.url },
    })
      .then(() => {
        toast.success("Your application was sent");
        onSent();
      })
      .catch((error: ApiError) => {
        setErrors(error.errors ?? {});
        setMessage(error.message);
      });
    setIsLoading(false);
  };

  return (
    <div className="grid items-start gap-6 xl:grid-cols-5">
      <section className="flex flex-col items-center rounded-xl bg-brand px-6 pb-8 text-brand-foreground xl:sticky xl:top-24 xl:col-span-2">
        {/* The shop sign changes while you type */}
        <HangingTag stringClass="h-20" className="w-60 bg-marigold pb-7">
          <p>Now open</p>
          <p className="mt-1 font-heading text-2xl leading-tight font-bold wrap-anywhere">
            {businessName || "Your shop"}
          </p>
        </HangingTag>

        <ol className="mt-8 w-full max-w-sm space-y-5">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-marigold font-heading font-bold text-marigold">
                {index + 1}
              </span>
              <div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="text-brand-foreground/80">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="min-w-0 space-y-6 rounded-xl border bg-card p-5 sm:p-6 xl:col-span-3"
      >
        <h2 className="font-heading text-2xl font-bold">Open your shop</h2>
        <FormField
          label="Shop name"
          name="businessName"
          maxLength={60}
          placeholder="Karim's Second Hand"
          value={businessName}
          onChange={(event) => {
            setBusinessName(event.target.value);
            setErrors({ ...errors, businessName: "" });
          }}
          error={errors.businessName}
        />
        <TextAreaField
          label="What do you want to sell?"
          name="businessDescription"
          rows={4}
          maxLength={500}
          placeholder="Used phones and laptops. I test everything before I sell it."
          value={businessDescription}
          onChange={(event) => {
            setBusinessDescription(event.target.value);
            setErrors({ ...errors, businessDescription: "" });
          }}
          error={errors.businessDescription}
        />
        <div>
          <p className="mb-1.5 font-medium">NID or trade license</p>
          <ImageField
            name="nidOrDocument"
            text="Add a photo, up to 4 MB"
            preview={preview}
            error={errors.nidOrDocument}
            onChange={(newPhoto) => {
              setPhoto(newPhoto);
              setPreview(URL.createObjectURL(newPhoto));
              setErrors({ ...errors, nidOrDocument: "" });
            }}
          />
        </div>
        <FormMessage message={message} />
        <SubmitButton isLoading={isLoading || isBusy} loadingText="Sending...">
          Send application
        </SubmitButton>
      </form>
    </div>
  );
}
