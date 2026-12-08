import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/sections/PageHeader";

export default function Privacy() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-grow outline-none">
        <PageHeader
          eyebrow="Your information"
          title="Privacy Notice"
          description="How Jambo Agri handles information submitted through this website."
        />
        <article className="container mx-auto max-w-3xl space-y-8 px-4 py-12 md:px-6 md:py-16">
          <section aria-labelledby="information-collected">
            <h2
              id="information-collected"
              className="mb-3 font-serif text-2xl font-bold text-primary"
            >
              Information you choose to provide
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              When you send an enquiry, we collect your name, email address,
              message, and any crop, variety, county, estimated quantity, or
              preferred planting-period details you include. If you request
              email updates, we also store your email address and consent
              status. Please do not include sensitive personal information.
            </p>
          </section>

          <section aria-labelledby="how-information-is-used">
            <h2
              id="how-information-is-used"
              className="mb-3 font-serif text-2xl font-bold text-primary"
            >
              How we use it
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              We use enquiry details to respond to you and provide relevant
              information about crops, availability, and next steps. Enquiries
              are stored in our managed database and sent through EmailJS, our
              email delivery provider, to the Jambo Agri contact inbox. If you
              request email updates, we use your address only to send a
              confirmation link and, after you confirm, occasional crop and
              seasonal planning updates when available. The website does not
              send scheduled newsletters. EmailJS and our database host may
              process information to provide these services under their own
              privacy terms.
            </p>
          </section>

          <section aria-labelledby="retention">
            <h2
              id="retention"
              className="mb-3 font-serif text-2xl font-bold text-primary"
            >
              Retention and requests
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Enquiry records are retained for business follow-up and may also
              remain in the recipient’s email inbox and delivery-provider
              systems according to their retention practices. Update
              subscriptions remain active until you unsubscribe or ask us to
              remove your address. To ask a question about your information or
              request its removal, email{" "}
              <a
                href="mailto:jamboagrilimited@gmail.com"
                className="font-semibold text-primary underline underline-offset-4 hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                jamboagrilimited@gmail.com
              </a>
              . We may need to retain records where required for legitimate
              business or legal reasons.
            </p>
          </section>

          <section aria-labelledby="protection">
            <h2
              id="protection"
              className="mb-3 font-serif text-2xl font-bold text-primary"
            >
              Protection and external resources
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              The contact and updates endpoints validate submissions, limit
              repeated requests, and use hidden spam-trap fields. Update
              requests require email confirmation before an address is
              subscribed. The confirmation email includes an unsubscribe link;
              any future update emails will also include one.
              These measures reduce abuse but cannot guarantee that every
              transmission or external service is risk-free. Our hosting
              provider may process technical request data to operate the site.
              The site also links to external resources such as KMD and KALRO;
              their privacy practices are separate from ours.
            </p>
          </section>

          <section aria-labelledby="local-preferences">
            <h2
              id="local-preferences"
              className="mb-3 font-serif text-2xl font-bold text-primary"
            >
              Local preferences and offline use
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              The county you select and your data-saver preference are stored
              in this browser when storage is available. The site does not
              request precise location or send the selected county to a
              forecast provider. If you choose the enquiry link, the county is
              added to the form URL to prefill it; our hosting provider may
              process that page request, and the details are sent to Jambo
              Agri only if you submit the form. If you open an external KMD or
              KALRO resource, that organization receives the request under its
              own privacy practices. The site may cache its app shell and
              static files on your device for offline browsing; enquiry
              submissions are not saved or sent while offline.
            </p>
          </section>

          <p className="border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
            This notice describes the current website enquiry flow. If the
            website begins collecting or using information in a different way,
            this notice should be updated.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
