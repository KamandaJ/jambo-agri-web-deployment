import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function EmailUpdatesSignup() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");
    setIsError(false);

    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/updates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          consent,
          website: formData.get("website"),
        }),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        setIsError(true);
        setMessage(result.error || "We could not process your request.");
        return;
      }

      setEmail("");
      setConsent(false);
      setMessage(
        "If confirmation is needed, check your inbox for a link. New or returning subscriptions activate only after you confirm."
      );
      toast({
        title: "Thanks for staying connected",
        description:
          "If your email needs confirmation, use the link we sent to activate farm updates.",
      });
    } catch (error) {
      console.error("Email updates signup failed.", error);
      setIsError(true);
      setMessage("We could not reach the signup service. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="email-updates"
      aria-labelledby="email-updates-heading"
      className="mb-10 rounded-2xl border border-primary/15 bg-card p-6 shadow-sm md:p-8"
    >
      <div className="mb-5 flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
          <Mail aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <h2
            id="email-updates-heading"
            className="font-serif text-2xl font-bold text-primary"
          >
            Get occasional farm updates
          </h2>
          <p className="mt-1 max-w-2xl leading-relaxed text-muted-foreground">
            Subscribe or return after unsubscribing to receive seasonal planning
            notes and crop availability updates. We’ll ask you to confirm your
            address, and you can unsubscribe at any time.
          </p>
        </div>
      </div>

      <form className="max-w-xl space-y-4" onSubmit={onSubmit}>
        <div>
          <label
            htmlFor="updates-email"
            className="mb-2 block text-sm font-medium text-foreground"
          >
            Email address
          </label>
          <Input
            id="updates-email"
            type="email"
            name="email"
            autoComplete="email"
            maxLength={254}
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <div className="flex items-start gap-3">
          <input
            id="updates-consent"
            type="checkbox"
            required
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            className="mt-1 h-4 w-4 accent-primary"
          />
          <label
            htmlFor="updates-consent"
            className="text-sm leading-relaxed text-muted-foreground"
          >
            I agree to receive occasional crop and seasonal planning updates
            from Jambo Agri. I understand I can unsubscribe at any time. See our{" "}
            <a
              href="/privacy"
              className="font-semibold text-primary underline underline-offset-2"
            >
              Privacy Notice
            </a>
            .
          </label>
        </div>

        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[10000px] h-px w-px overflow-hidden"
        />

        <Button type="submit" disabled={isSubmitting || !consent}>
          {isSubmitting ? "Submitting…" : "Request email updates"}
        </Button>
        <p className="text-sm leading-relaxed text-muted-foreground">
          We record your permission after you confirm your email. The website
          does not send scheduled newsletters.
        </p>

        {message && (
          <p
            role={isError ? "alert" : "status"}
            className={`text-sm leading-relaxed ${
              isError ? "text-destructive" : "text-muted-foreground"
            }`}
          >
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
