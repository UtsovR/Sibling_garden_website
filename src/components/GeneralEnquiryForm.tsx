import { useState } from "react";
import { generalEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import { CuteButton } from "./shared";
import { ConsentBox, Field, INPUT_CLS, WhatsAppReady, isPhoneValid } from "./form-shared";
import { cn } from "@/lib/utils";

type Values = { name: string; contactNumber: string; enquiryType: string; message: string };
type Errors = Partial<Record<keyof Values | "consent", string>>;

const ENQUIRY_TYPES = [
  "Admission Enquiry",
  "Programme Details",
  "School Visit",
  "Fees & Timings",
  "Something Else",
];

export function GeneralEnquiryForm() {
  const [values, setValues] = useState<Values>({
    name: "",
    contactNumber: "",
    enquiryType: "",
    message: "",
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string | null>(null);

  const set =
    (k: keyof Values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setValues((v) => ({ ...v, [k]: e.target.value }) as Values);

  const validate = (): boolean => {
    const e: Errors = {};
    if (!values.name.trim()) e.name = "Please tell us your name";
    if (!isPhoneValid(values.contactNumber)) e.contactNumber = "Please enter a valid mobile number";
    if (!values.enquiryType) e.enquiryType = "Please choose what your enquiry is about";
    if (!values.message.trim()) e.message = "Please write a short message";
    if (!consent) e.consent = "Please tick this box so we know you're happy to continue";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const msg = generalEnquiryMessage({
      name: values.name,
      contactNumber: values.contactNumber,
      enquiryType: values.enquiryType,
      message: values.message,
    });
    setMessage(msg);
    window.open(whatsappUrl(msg), "_blank", "noopener,noreferrer");
  };

  if (message) {
    return (
      <WhatsAppReady message={message} heading="Your Message is Ready!" onBack={() => setMessage(null)} />
    );
  }

  return (
    <form onSubmit={submit} noValidate className="sticker relative p-6 sm:p-8">
      <div className="mb-6 text-center">
        <div className="mb-2 text-4xl">💬</div>
        <h3 className="font-display text-2xl font-semibold text-foreground">General Enquiry</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          A little note for our school team — we'll chat on WhatsApp.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Parent/Guardian Name" required error={errors.name}>
          <input
            className={INPUT_CLS}
            value={values.name}
            onChange={set("name")}
            placeholder="e.g. Sunita Roy"
            autoComplete="name"
          />
        </Field>
        <Field label="Contact Number" required error={errors.contactNumber}>
          <input
            className={INPUT_CLS}
            value={values.contactNumber}
            onChange={set("contactNumber")}
            placeholder="e.g. 98XXXXXX21"
            inputMode="tel"
            autoComplete="tel"
          />
        </Field>
        <Field label="Enquiry Type" required error={errors.enquiryType}>
          <select className={INPUT_CLS} value={values.enquiryType} onChange={set("enquiryType")}>
            <option value="">Choose one…</option>
            {ENQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Message" required error={errors.message} className="sm:col-span-2">
          <textarea
            className={cn(INPUT_CLS, "min-h-28 resize-y")}
            value={values.message}
            onChange={set("message")}
            placeholder="How can we help you?"
            maxLength={600}
          />
        </Field>
      </div>

      <div className="mt-5">
        <ConsentBox checked={consent} onChange={setConsent} error={errors.consent}>
          I understand my details will be opened in WhatsApp for me to review and send to the school.
          Nothing is submitted or stored on this website.
        </ConsentBox>
      </div>

      <div className="mt-6 text-center">
        <CuteButton type="submit" variant="primary" className="w-full !py-4 text-lg sm:w-auto sm:!px-10">
          Send Message on WhatsApp 💬
        </CuteButton>
      </div>
    </form>
  );
}
