import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import {
  CONTACT_EMAIL,
  CONTACT_NAME,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  whatsappUrl,
} from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact — Tul Kul",
  description: "Get in touch with Tul Kul, Kashmir.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-rust">
          Get in touch
        </span>
        <h1 className="mt-3 font-serif text-5xl text-ink">Contact Us</h1>
        <p className="mx-auto mt-4 max-w-xl text-walnut-light">
          Questions about an order, wholesale enquiries, or just want to say
          hello from the valley? Write to us.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <h2 className="font-serif text-2xl text-ink">Reach us</h2>
          <dl className="mt-6 space-y-5 text-sm">
            <div>
              <dt className="text-walnut">Name</dt>
              <dd className="mt-1 text-ink">{CONTACT_NAME}</dd>
            </div>
            <div>
              <dt className="text-walnut">Email</dt>
              <dd className="mt-1 text-ink">
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-rust">
                  {CONTACT_EMAIL}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-walnut">Phone &amp; WhatsApp</dt>
              <dd className="mt-1 text-ink">
                <a
                  href={whatsappUrl("Hello Tul Kul!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-rust"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-walnut">Instagram</dt>
              <dd className="mt-1 text-ink">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-rust"
                >
                  @{INSTAGRAM_HANDLE}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-walnut">Studio</dt>
              <dd className="mt-1 text-ink">Srinagar, Jammu &amp; Kashmir, India</dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-3">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
