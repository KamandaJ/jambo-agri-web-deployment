import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, Mail, Sprout } from "lucide-react";
import PageHeader from "@/components/sections/PageHeader";
import PurchaseJourney from "@/components/sections/PurchaseJourney";
import { toNestErrors } from "@hookform/resolvers";
import { useForm, type FieldError, type Resolver } from "react-hook-form";
import * as z from "zod";
import { useState, useEffect, useRef } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "wouter";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { KENYA_COUNTIES } from "@shared/counties";
import { cropOptions } from "./Crops";
import headerImage from "@assets/generated_images/optimized/tissue_culture_header.jpg";

const formSchema = z
  .object({
    name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(100, "Name must be 100 characters or fewer"),
    email: z
      .string()
      .email("Invalid email address")
      .max(254, "Email address must be 254 characters or fewer"),
    phone: z
      .string()
      .trim()
      .max(40, "Phone number must be 40 characters or fewer"),
    crop: z.string().max(100, "Crop name must be 100 characters or fewer"),
    variety: z
      .string()
      .max(100, "Variety name must be 100 characters or fewer"),
    county: z.string().max(100, "County must be 100 characters or fewer"),
    message: z
      .string()
      .min(10, "Message must be at least 10 characters")
      .max(3000, "Message must be 3,000 characters or fewer"),
    consent: z.boolean().refine((value) => value, {
      message: "Please agree to the privacy notice before sending.",
    }),
    website: z.string().max(200).optional(),
  })
  .superRefine((values, context) => {
    const selectedCrop = cropOptions.find((crop) => crop.name === values.crop);

    if (values.crop && !selectedCrop) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Select a crop from the list.",
        path: ["crop"],
      });
    }

    if (
      values.variety &&
      !selectedCrop?.varieties.some((variety) => variety === values.variety)
    ) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Choose a variety listed for the selected crop.",
        path: ["variety"],
      });
    }
  });

type ContactFormValues = z.infer<typeof formSchema>;

const contactFormResolver: Resolver<ContactFormValues> = async (
  values,
  _context,
  options
) => {
  const result = await formSchema.safeParseAsync(values);

  if (result.success) {
    return { values: result.data, errors: {} };
  }

  const errors: Record<string, FieldError> = {};
  for (const issue of result.error.issues) {
    const fieldPath = issue.path.join(".");
    if (!errors[fieldPath]) {
      errors[fieldPath] = { type: issue.code, message: issue.message };
    }
  }

  return { values: {}, errors: toNestErrors(errors, options) };
};

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submissionKey = useRef(crypto.randomUUID());

  const form = useForm<ContactFormValues>({
    resolver: contactFormResolver,
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      crop: "",
      variety: "",
      county: "",
      message: "",
      consent: false,
      website: "",
    },
  });
  const selectedCropName = form.watch("crop");
  const selectedCropOption = cropOptions.find(
    (option) => option.name === selectedCropName
  );

  // Prefill the enquiry form or scroll to a requested Contact section.
  const formRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hash = window.location.hash;
    const email = params.get("email");
    const message = params.get("message");
    const crop = params.get("crop")?.trim().replace(/\s+/g, " ").slice(0, 100);
    const variety = params
      .get("variety")
      ?.trim()
      .replace(/\s+/g, " ")
      .slice(0, 100);
    const county = params
      .get("county")
      ?.trim()
      .replace(/\s+/g, " ")
      .slice(0, 100);

    if (email) {
      form.setValue("email", email);
    }
    if (message) {
      form.setValue("message", message);
    }
    const selectedCrop = cropOptions.find((option) => option.name === crop);
    const selectedVariety = selectedCrop?.varieties.find(
      (option) => option === variety
    );

    if (selectedCrop) {
      form.setValue("crop", selectedCrop.name);
    }
    if (selectedVariety) {
      form.setValue("variety", selectedVariety);
    }
    if (county) {
      if (KENYA_COUNTIES.some((countyName) => countyName === county)) {
        form.setValue("county", county);
      }
    }
    if (!message && selectedCrop) {
      const interest = selectedVariety
        ? `${selectedVariety} (${selectedCrop.name})`
        : selectedCrop.name;
      form.setValue(
        "message",
        `I'm interested in ${interest}. Please share availability and growing guidance.`
      );
    }

    if (
      hash === "#contact-form" ||
      email ||
      message ||
      crop ||
      variety ||
      county
    ) {
      setTimeout(() => {
        if (formRef.current) {
          formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
          const focusEl = message || crop || variety
            ? formRef.current.querySelector<HTMLTextAreaElement>("textarea")
            : county
              ? formRef.current.querySelector<HTMLSelectElement>(
                  'select[name="county"]'
                )
              : formRef.current.querySelector<HTMLInputElement>("input");
          focusEl?.focus();
        }
      }, 150);

      const url = new URL(window.location.href);
      url.search = "";
      window.history.replaceState({}, "", url.toString());
    }
  }, [form]);

  async function onSubmit(values: ContactFormValues) {
    setIsSubmitting(true);
    const message = [
      values.crop && `Crop: ${values.crop}`,
      values.variety && `Variety: ${values.variety}`,
      values.phone && `Preferred phone number: ${values.phone}`,
      values.county && `County: ${values.county}`,
      `Message:\n${values.message}`,
    ]
      .filter(Boolean)
      .join("\n\n");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissionKey: submissionKey.current,
          name: values.name,
          email: values.email,
          message,
          consent: values.consent,
          website: values.website,
        }),
      });

      if (response.status === 429) {
        toast({
          title: "Please try again later",
          description:
            "We’ve received several requests from this connection. Please wait a few minutes before trying again.",
          variant: "destructive",
        });
        return;
      }
      if (!response.ok) {
        throw new Error(`Contact service returned ${response.status}`);
      }

      const result = (await response.json()) as {
        confirmationSent?: boolean | null;
        notificationSent?: boolean;
      };

      const enquiryDescription =
        result.notificationSent === false
          ? "Your enquiry is safely saved, but we could not notify the team by email. Please email us directly if you need a prompt reply."
          : result.confirmationSent === false
            ? "Your enquiry reached our team. We could not send a separate email receipt, but the team will reply to you."
            : "Your enquiry has been sent to our team. We’ll reply by email with next steps. This is not an order confirmation.";

      toast({
        title: result.notificationSent === false ? "Enquiry saved" : "Enquiry sent",
        description: enquiryDescription,
        variant: "default",
      });
      form.reset();
      submissionKey.current = crypto.randomUUID();
    } catch (error) {
      console.error("Contact submission failed:", error);
      toast({
        title: "Message could not be sent",
        description:
          "Please try again later or email jamboagrilimited@gmail.com directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-grow outline-none">
        <PageHeader
          eyebrow="Let’s grow together"
          title="We’d love to hear from you"
          description="Tell us what you’re growing and how we can help. Our team is ready to support your next step."
          image={headerImage}
          imageAlt="Tissue culture plants growing in a nursery"
        />

        <div className="container mx-auto px-4 py-14 md:px-6 md:py-20">
          <PurchaseJourney activeStep={3} />
          <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="space-y-8 pt-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">
                <Sprout className="h-4 w-4" />
                Growing better, together
              </div>
              <div>
                <h2 className="mb-4 font-serif text-3xl font-bold leading-tight text-primary md:text-4xl">
                  Have a crop or planting-material question?
                </h2>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Tell us the crop or variety, your county, and what you’re
                  planning. We’ll follow up by email with relevant next steps.
                </p>
              </div>

              <Card className="overflow-hidden border-border/70 shadow-lg shadow-primary/5">
                <CardContent className="flex items-start gap-4 p-6 md:p-7">
                  <div className="rounded-2xl bg-secondary/15 p-3 text-secondary">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                      Prefer email?
                    </p>
                    <a
                      href="mailto:jamboagrilimited@gmail.com"
                      className="group inline-flex items-center gap-2 break-all font-semibold text-primary transition-colors hover:text-secondary"
                    >
                      jamboagrilimited@gmail.com
                      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </CardContent>
              </Card>

            </div>

            <div
              ref={formRef}
              id="contact-form"
              className="scroll-mt-24 rounded-3xl border border-border bg-card p-6 shadow-xl shadow-primary/5 sm:p-9"
            >
              <div className="mb-8">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.16em] text-secondary">
                  Contact our team
                </p>
                <h2 className="mb-2 font-serif text-2xl font-bold text-primary md:text-3xl">
                  Send us a message
                </h2>
                <p className="text-muted-foreground">
                  Required: your name, email, and a short message. Crop,
                  variety, county, and phone number are optional but help us
                  give a more useful reply.
                </p>
              </div>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <fieldset className="space-y-4">
                    <legend className="mb-1 text-sm font-bold text-primary">
                      Your contact details
                    </legend>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email address</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="you@example.com"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone number (optional)</FormLabel>
                          <FormControl>
                            <Input
                              type="tel"
                              autoComplete="tel"
                              inputMode="tel"
                              placeholder="If you prefer a phone follow-up"
                              maxLength={40}
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            We’ll use it only to follow up about this enquiry.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    </div>
                  </fieldset>

                  <fieldset className="space-y-4">
                    <legend className="mb-1 text-sm font-bold text-primary">
                      What are you planning?
                    </legend>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="crop"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Crop of interest (optional)</FormLabel>
                          <FormControl>
                            <select
                              className="min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-base text-foreground"
                              {...field}
                              onChange={(event) => {
                                const cropChanged =
                                  event.currentTarget.value !== field.value;
                                field.onChange(event);
                                if (cropChanged) {
                                  form.setValue("variety", "", {
                                    shouldDirty: true,
                                  });
                                }
                              }}
                            >
                              <option value="">Select a crop</option>
                              {cropOptions.map((option) => (
                                <option key={option.name} value={option.name}>
                                  {option.name}
                                </option>
                              ))}
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="variety"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Variety (optional)</FormLabel>
                          <FormControl>
                            <select
                              className="min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-base text-foreground disabled:cursor-not-allowed disabled:opacity-60"
                              disabled={!selectedCropOption}
                              {...field}
                            >
                              <option value="">
                                {selectedCropOption
                                  ? "Select a variety"
                                  : "Select a crop first"}
                              </option>
                              {selectedCropOption?.varieties.map((variety) => (
                                <option key={variety} value={variety}>
                                  {variety}
                                </option>
                              ))}
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="county"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>County</FormLabel>
                          <FormControl>
                            <select
                              autoComplete="address-level1"
                              className="min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-base text-foreground"
                              {...field}
                            >
                              <option value="">Select a county (optional)</option>
                              {KENYA_COUNTIES.map((countyName) => (
                                <option key={countyName} value={countyName}>
                                  {countyName}
                                </option>
                              ))}
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    </div>
                  </fieldset>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>How can we help?</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="For example: I’m interested in [crop/variety] in [county]. Please share current availability and relevant growing details."
                            className="min-h-32 resize-y"
                            maxLength={3000}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div
                    aria-hidden="true"
                    className="hidden"
                  >
                    <input
                      id="website"
                      type="text"
                      tabIndex={-1}
                      aria-hidden="true"
                      autoComplete="off"
                      {...form.register("website")}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="consent"
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex items-start gap-3">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <FormLabel className="cursor-pointer font-normal leading-relaxed text-muted-foreground">
                            I agree that Jambo Agri may use the details in this
                            form to respond to my enquiry.
                          </FormLabel>
                        </div>
                        <FormDescription>
                          Read our{" "}
                          <Link
                            href="/privacy"
                            className="font-semibold text-primary underline underline-offset-4 hover:text-secondary"
                          >
                            privacy notice
                          </Link>
                          .
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-12 w-full bg-secondary font-bold text-white hover:bg-secondary/90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? "Sending enquiry..." : "Send enquiry"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}