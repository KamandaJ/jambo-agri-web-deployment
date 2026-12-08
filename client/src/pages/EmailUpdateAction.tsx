import { useEffect, useState } from "react";
import { Link } from "wouter";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface EmailUpdateActionProps {
  action: "confirm" | "unsubscribe";
}

export default function EmailUpdateAction({
  action,
}: EmailUpdateActionProps) {
  const { toast } = useToast();
  const [token] = useState(
    () => new URLSearchParams(window.location.search).get("token") ?? ""
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const isConfirmation = action === "confirm";

  useEffect(() => {
    window.history.replaceState({}, "", window.location.pathname);
  }, []);

  async function submitAction() {
    if (!token) {
      setIsError(true);
      setMessage("This link is missing its security token.");
      return;
    }

    setIsSubmitting(true);
    setIsError(false);
    setMessage("");
    try {
      const response = await fetch(`/api/updates/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const result = (await response.json()) as {
        error?: string;
        resubscribed?: boolean;
      };

      if (!response.ok) {
        setIsError(true);
        setMessage(result.error || "We could not update your subscription.");
        return;
      }

      setMessage(
        isConfirmation
          ? result.resubscribed
            ? "Welcome back. Your subscription is active again."
            : "Your opt-in is confirmed and recorded. Updates are occasional, not sent on a fixed schedule."
          : "You have been unsubscribed. We will not send further update emails to this address."
      );
      toast({
        title: isConfirmation
          ? result.resubscribed
            ? "Welcome back to the growing community!"
            : "You’re on the list!"
          : "We’re sorry to see you go",
        description: isConfirmation
          ? result.resubscribed
            ? "Your farm updates are active again. We’ll keep you posted when there’s something useful to share."
            : "Your email preference is confirmed. Updates are occasional and not on a fixed schedule."
          : "You’re unsubscribed. If you ever want to grow with us again, you can rejoin from the Contact page.",
      });
    } catch (error) {
      console.error("Email updates action failed.", error);
      setIsError(true);
      setMessage("We could not reach the subscription service. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="container mx-auto flex flex-1 items-center px-4 py-16 outline-none md:px-6"
      >
        <section
          aria-labelledby="email-update-action-heading"
          className="mx-auto w-full max-w-xl rounded-2xl border border-border bg-card p-6 shadow-sm md:p-9"
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-secondary">
            Email preferences
          </p>
          <h1
            id="email-update-action-heading"
            className="mb-4 font-serif text-3xl font-bold text-primary"
          >
            {isConfirmation ? "Confirm your updates" : "Unsubscribe from updates"}
          </h1>
          <p className="mb-6 leading-relaxed text-muted-foreground">
            {isConfirmation
              ? "Confirm your email address to start receiving occasional crop and seasonal planning updates."
              : "Confirm that you no longer want to receive crop and seasonal planning updates."}
          </p>

          {!message ? (
            <Button
              type="button"
              onClick={submitAction}
              disabled={isSubmitting || !token}
            >
              {isSubmitting
                ? "Updating…"
                : isConfirmation
                  ? "Confirm subscription"
                  : "Unsubscribe"}
            </Button>
          ) : (
            <p
              role={isError ? "alert" : "status"}
              className={`mb-6 leading-relaxed ${
                isError ? "text-destructive" : "text-primary"
              }`}
            >
              {message}
            </p>
          )}

          <p className="mt-6 text-sm text-muted-foreground">
            <Link href="/contact" className="font-semibold text-primary underline">
              Return to the contact page
            </Link>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
