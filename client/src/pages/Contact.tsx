import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, Mail, Sprout } from "lucide-react";
import PageHeader from "@/components/sections/PageHeader";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import { useState, useEffect, useRef } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  // Initialize EmailJS once when component mounts
  useEffect(() => {
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    
    if (!publicKey) {
      console.error("EmailJS public key not found in environment variables");
      toast({
        title: "Configuration Error",
        description: "Email service is not properly configured. Please contact support.",
        variant: "destructive",
      });
      return;
    }

    try {
      emailjs.init(publicKey);
      setIsInitialized(true);
    } catch (error) {
      console.error("Failed to initialize EmailJS:", error);
      toast({
        title: "Service Error",
        description: "Failed to initialize email service.",
        variant: "destructive",
      });
    }
  }, [toast]);

  // Prefill and scroll to form when contact link includes query params or hash
  const formRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const email = params.get("email");
    const message = params.get("message");

    if (email) {
      form.setValue("email", email);
    }
    if (message) {
      form.setValue("message", message);
    }

    if (window.location.hash === "#contact-form" || email || message) {
      setTimeout(() => {
        if (formRef.current) {
          formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
          const focusEl = message
            ? formRef.current.querySelector<HTMLTextAreaElement>("textarea")
            : formRef.current.querySelector<HTMLInputElement>("input");
          focusEl?.focus();
        }
      }, 150);

      const url = new URL(window.location.href);
      url.search = "";
      window.history.replaceState({}, "", url.toString());
    }
  }, [form]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Validate configuration
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const recipientEmail = import.meta.env.VITE_RECIPIENT_EMAIL || "jamboagrilimited@gmail.com";

    if (!serviceId || !templateId) {
      toast({
        title: "Configuration Error",
        description: "Email service is not properly configured.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    const templateParams = {
      from_name: values.name,
      from_email: values.email,
      message: values.message,
      to_email: recipientEmail,
    };

    emailjs
      .send(serviceId, templateId, templateParams)
      .then(() => {
        toast({
          title: "Message Sent Successfully!",
          description: "We have received your inquiry and will contact you soon.",
          variant: "default",
        });
        form.reset();
      })
      .catch((error) => {
        console.error("Email sending failed:", error);
        toast({
          title: "Failed to send message",
          description: "Please try again later or email us directly.",
          variant: "destructive",
        });
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  }

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow">
        <PageHeader
          eyebrow="Let’s grow together"
          title="We’d love to hear from you"
          description="Tell us what you’re growing and how we can help. Our team is ready to support your next step."
        />

        <div className="container mx-auto px-4 py-14 md:px-6 md:py-20">
          <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="space-y-8 pt-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">
                <Sprout className="h-4 w-4" />
                Growing better, together
              </div>
              <div>
                <h2 className="mb-4 font-serif text-3xl font-bold leading-tight text-primary md:text-4xl">
                  Ready to make your next harvest your best?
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
                  Fill in the form and we’ll get back to you by email.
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
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    disabled={isSubmitting || !isInitialized}
                    className="h-12 w-full bg-secondary font-bold text-white hover:bg-secondary/90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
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