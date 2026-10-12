import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy and data protection information in compliance with GDPR.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
        Privacy Policy
      </h1>

      <div className="mt-10 space-y-8 text-[var(--foreground)]">
        <section>
          <h2 className="text-lg font-semibold">1. Data Controller</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            The data controller responsible for the processing of personal data
            on this website is:
          </p>
          <div className="mt-2 space-y-1 text-sm text-[var(--muted-foreground)]">
            <p>Holger Schrinner</p>
            <p>[Address placeholder]</p>
            <p>Email: info@holger-schrinner.de</p>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold">
            2. Data Collection on This Website
          </h2>

          <h3 className="mt-4 font-medium">Server Log Files</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
            The hosting provider of this website automatically collects and
            stores information in server log files that your browser transmits
            automatically. These include: browser type and version, operating
            system, referrer URL, hostname of the accessing computer, and time of
            the server request. This data cannot be attributed to specific
            individuals and is not combined with other data sources. The legal
            basis for processing is Art. 6(1)(f) GDPR (legitimate interest in
            ensuring the secure and efficient operation of the website).
          </p>

          <h3 className="mt-4 font-medium">Contact Form</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
            If you send inquiries via the contact form, your data from the form
            — including the name, email address, subject, and message you provide
            — will be stored for the purpose of processing your request and in
            case of follow-up questions. The legal basis is Art. 6(1)(b) GDPR
            (performance of a contract or pre-contractual measures) or Art.
            6(1)(f) GDPR (legitimate interest in responding to your inquiry). We
            will not share this data without your consent.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold">
            3. Purpose and Legal Basis
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            Personal data is processed for the following purposes:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-[var(--muted-foreground)]">
            <li>
              Providing and maintaining the website (Art. 6(1)(f) GDPR)
            </li>
            <li>
              Responding to contact inquiries (Art. 6(1)(b) or Art. 6(1)(f)
              GDPR)
            </li>
            <li>
              Analysing website usage for improvement (Art. 6(1)(f) GDPR)
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold">4. Data Retention</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            Personal data submitted through the contact form is retained only as
            long as necessary to process and respond to your inquiry. Server log
            files are automatically deleted after 30 days. If a longer retention
            period is required by law (e.g., for tax or commercial law purposes),
            the data will be deleted after the statutory retention period expires.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold">5. Your Rights</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            Under the General Data Protection Regulation (GDPR), you have the
            following rights regarding your personal data:
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-[var(--muted-foreground)]">
            <li>
              <strong>Right of access</strong> (Art. 15 GDPR) — obtain
              confirmation about whether your data is being processed and access
              to that data.
            </li>
            <li>
              <strong>Right to rectification</strong> (Art. 16 GDPR) — request
              correction of inaccurate data.
            </li>
            <li>
              <strong>Right to erasure</strong> (Art. 17 GDPR) — request
              deletion of your personal data under certain conditions.
            </li>
            <li>
              <strong>Right to restriction of processing</strong> (Art. 18 GDPR)
              — request that processing be limited.
            </li>
            <li>
              <strong>Right to data portability</strong> (Art. 20 GDPR) —
              receive your data in a structured, machine-readable format.
            </li>
            <li>
              <strong>Right to object</strong> (Art. 21 GDPR) — object to
              processing based on legitimate interests.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold">
            6. Right to Lodge a Complaint
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            You have the right to lodge a complaint with a data protection
            supervisory authority if you believe that the processing of your
            personal data violates the GDPR (Art. 77 GDPR).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold">7. Contact for Data Protection</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
            For any questions regarding data protection or to exercise your
            rights, please contact:
          </p>
          <div className="mt-2 space-y-1 text-sm text-[var(--muted-foreground)]">
            <p>Holger Schrinner</p>
            <p>Email: info@holger-schrinner.de</p>
          </div>
        </section>

        <p className="pt-4 text-xs text-[var(--muted-foreground)]">
          Last updated: October 2026
        </p>
      </div>
    </div>
  );
}
