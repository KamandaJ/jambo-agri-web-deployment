export type EmailTemplateParams = Record<string, string>;

export async function sendEmail(
  templateParams: EmailTemplateParams,
  templateOverride?: string,
  options: { maxAttempts?: number; timeoutMs?: number } = {}
): Promise<{ sent: boolean; attempts: number }> {
  const maxAttempts = options.maxAttempts ?? 2;
  const timeoutMs = options.timeoutMs ?? 3000;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId =
    templateOverride || process.env.EMAILJS_TEMPLATE_ID;

  if (!publicKey || !serviceId || !templateId) {
    console.error("Contact email service is missing required configuration.");
    return { sent: false, attempts: 0 };
  }

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    let shouldRetry = false;

    try {
      const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateOverride || templateId,
            user_id: publicKey,
            template_params: templateParams,
          }),
          signal: controller.signal,
        }
      );

      if (response.ok) return { sent: true, attempts: attempt + 1 };
      shouldRetry =
        response.status === 408 ||
        response.status === 429 ||
        response.status >= 500;
      if (!shouldRetry) {
        console.error(
          `Contact email provider rejected the request with status ${response.status}.`
        );
        return { sent: false, attempts: attempt + 1 };
      }
      console.error(
        `Contact email provider returned retryable status ${response.status}.`
      );
    } catch (error) {
      shouldRetry = true;
      console.error(
        "Contact email provider request failed.",
        error instanceof Error ? error.name : "Unknown error"
      );
    } finally {
      clearTimeout(timeout);
    }

    if (!shouldRetry || attempt === maxAttempts - 1) {
      return { sent: false, attempts: attempt + 1 };
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
  }

  return { sent: false, attempts: maxAttempts };
}
