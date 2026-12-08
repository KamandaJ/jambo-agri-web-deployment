import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, Mail, Sprout } from "lucide-react";
import PageHeader from "@/components/sections/PageHeader";
import PurchaseJourney from "@/components/sections/PurchaseJourney";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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

const formSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be 100 characters or fewer"),
  email: z
    .string()
    .email("Invalid email address")
    .max(254, "Email address must be 254 characters or fewer"),
  crop: z.string().max(100, "Crop name must be 100 characters or fewer"),
  variety: z.string().max(100, "Variety name must be 100 characters or fewer"),
  county: z.string().max(100, "County must be 100 characters or fewer"),
  plantingPeriod: z
    .string()
    .max(120, "Planting period must be 120 characters or fewer"),
  quantity: z
    .string()
    .regex(/^\d{0,7}$/, "Enter a whole number of plants (up to 7 digits)"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(3000, "Message must be 3,000 characters or fewer"),
  consent: z.boolean().refine((value) => value, {
    message: "Please agree to the privacy notice before sending.",
  }),
  website: z.string().max(200).optional(),
});

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submissionKey = useRef(crypto.randomUUID());

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      crop: "",
      variety: "",
      county: "",
      plantingPeriod: "",
      quantity: "",
      message: "",
      consent: false,
      website: "",
    },
  });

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
    if (crop) {
      form.setValue("crop", crop);
    }
    if (variety) {
      form.setValue("variety", variety);
    }
    if (county) {
      form.setValue("county", county);
    }
    if (!message && (crop || variety)) {
      const interest = variety
        ? `${variety}${crop ? ` (${crop})` : ""}`
        : crop;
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
              ? formRef.current.querySelector<HTMLInputElement>(
                  'input[name="county"]'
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

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    const message = [
      values.crop && `Crop: ${values.crop}`,
      values.variety && `Variety: ${values.variety}`,
      values.county && `County: ${values.county}`,
      values.plantingPeriod &&
        `Preferred planting period: ${values.plantingPeriod}`,
      values.quantity && `Estimated quantity: ${values.quantity}`,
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
                  Whether you’re exploring tissue culture plants or planning an
                  order, send us a note. We’ll be happy to help you find the right
                  place to start.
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

              <div className="rounded-2xl border border-border/70 bg-muted/30 p-6 md:p-7">
                <h3 className="mb-3 font-serif text-xl font-bold text-primary">
                  Step 4: Confirm details before payment
                </h3>
                <p className="mb-4 leading-relaxed text-muted-foreground">
                  Product availability, pricing, lead times, and delivery or
                  collection arrangements can change. Ask the team for written
                  confirmation before making payment.
                </p>
                <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <li>
                    Confirm crop, variety, quantity, current price, and
                    availability or lead time.
                  </li>
                  <li>
                    Ask for applicable seed-class, certification, or batch
                    information for the product offered.
                  </li>
                  <li>
                    Agree delivery or collection charges, handling details,
                    and the terms for changes, cancellations, or damaged
                    material.
                  </li>
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  This website accepts enquiries only; it does not confirm
                  orders or take payment.
                </p>
              </div>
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
                  Our team will reply by email. Timing can vary; include your
                  county, quantity, and intended planting period to help us
                  respond with relevant next steps.
                </p>
              </div>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                      name="crop"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Crop of interest</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g. Tissue Culture Bananas"
                              maxLength={100}
                              {...field}
                            />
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
                            <Input
                              placeholder="e.g. Grand Nain"
                              maxLength={100}
                              {...field}
                            />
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
                            <Input
                              autoComplete="address-level1"
                              placeholder="e.g. Kirinyaga"
                              maxLength={100}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="quantity"
                      render={({ field }) => (
                        <FormItem className="sm:col-span-2">
                          <FormLabel>
                            Estimated quantity of plants (optional)
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              min="1"
                              max="9999999"
                              inputMode="numeric"
                              placeholder="Enter a whole number"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="plantingPeriod"
                      render={({ field }) => (
                        <FormItem className="sm:col-span-2">
                          <FormLabel>Preferred planting period (optional)</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g. within the next three months"
                              maxLength={120}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>How can we help?</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us a little about what you need..."
                            className="min-h-[150px] resize-y"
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