import { useState } from "react";
import { PROGRAMMES } from "@/config/school";
import { admissionEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import { CuteButton } from "./shared";
import { ConsentBox, Field, INPUT_CLS, WhatsAppReady, isPhoneValid } from "./form-shared";
import { cn } from "@/lib/utils";

type Values = {
  parentName: string;
  parentMobile: string;
  childName: string;
  childAgeDob: string;
  programme: string;
  session: string;
  contactTime: string;
  questions: string;
};
type Errors = Partial<Record<keyof Values | "consent", string>>;

const CONTACT_TIMES = ["Any time", "Morning", "Afternoon", "Evening"];

export function AdmissionEnquiryForm({ defaultProgramme }: { defaultProgramme?: string | undefined }) {
  const [values, setValues] = useState<Values>({
    parentName: "",
    parentMobile: "",
    childName: "",
    childAgeDob: "",
    programme:
      (defaultProgramme && PROGRAMMES.find((p) => p.id === defaultProgramme)?.name) ?? "",
    session: "",
    contactTime: "",
    questions: "",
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
    if (!values.parentName.trim()) e.parentName = "Please tell us your name";
    if (!isPhoneValid(values.parentMobile)) e.parentMobile = "Please enter a valid mobile number";
    if (!values.childName.trim()) e.childName = "Please tell us your little one's name";
    if (!values.childAgeDob.trim()) e.childAgeDob = "Please share your child's age or date of birth";
    if (!values.programme) e.programme = "Please choose a programme";
    if (!consent) e.consent = "Please tick this box so we know you're happy to continue";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const msg = admissionEnquiryMessage({
      parentName: values.parentName,
      parentMobile: values.parentMobile,
      childName: values.childName,
      childAgeDob: values.childAgeDob,
      programme: values.programme,
      session: values.session,
      contactTime: values.contactTime,
      questions: values.questions,
    });
    setMessage(msg);
    window.open(whatsappUrl(msg), "_blank", "noopener,noreferrer");
  };

  if (message) {
    return (
      <WhatsAppReady
        message={message}
        heading="Your Admission Enquiry is Ready!"
        onBack={() => setMessage(null)}
      />
    );
  }

  return (
    <form onSubmit={submit} noValidate className="sticker relative p-6 sm:p-8">
      <div className="mb-6 text-center">
        <div className="mb-2 text-4xl">📋</div>
        <h3 className="font-display text-2xl font-semibold text-foreground">Admission Enquiry Form</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Fill in these happy little fields — we'll prepare a WhatsApp message for you.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Parent/Guardian Full Name" required error={errors.parentName}>
          <input
            className={INPUT_CLS}
            value={values.parentName}
            onChange={set("parentName")}
            placeholder="e.g. Priya Sharma"
            autoComplete="name"
          />
        </Field>
        <Field label="Parent Mobile Number" required error={errors.parentMobile}>
          <input
            className={INPUT_CLS}
            value={values.parentMobile}
            onChange={set("parentMobile")}
            placeholder="e.g. 98XXXXXX21"
            inputMode="tel"
            autoComplete="tel"
          />
        </Field>
        <Field label="Child's Full Name" required error={errors.childName}>
          <input
            className={INPUT_CLS}
            value={values.childName}
            onChange={set("childName")}
            placeholder="e.g. Aarav Sharma"
          />
        </Field>
        <Field label="Child's Age or Date of Birth" required error={errors.childAgeDob}>
          <input
            className={INPUT_CLS}
            value={values.childAgeDob}
            onChange={set("childAgeDob")}
            placeholder="e.g. 3 years / 12 May 2023"
          />
        </Field>
        <Field label="Programme Interested In" required error={errors.programme}>
          <select className={INPUT_CLS} value={values.programme} onChange={set("programme")}>
            <option value="">Choose a programme…</option>
            {PROGRAMMES.map((p) => (
              <option key={p.id} value={p.name}>
                {p.emoji} {p.name}
              </option>
            ))}
            <option value="Not sure yet">🤔 Not sure yet — please advise</option>
          </select>
        </Field>
        <Field label="Preferred Admission Session/Year" hint="Optional">
          <input
            className={INPUT_CLS}
            value={values.session}
            onChange={set("session")}
            placeholder="e.g. 2026–27"
          />
        </Field>
        <Field label="Preferred Contact Time" hint="Optional" className="sm:col-span-2">
          <select className={INPUT_CLS} value={values.contactTime} onChange={set("contactTime")}>
            <option value="">Any time is fine</option>
            {CONTACT_TIMES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Questions or Special Requests" hint="Optional" className="sm:col-span-2">
          <textarea
            className={cn(INPUT_CLS, "min-h-24 resize-y")}
            value={values.questions}
            onChange={set("questions")}
            placeholder="Anything you'd like to ask us…"
            maxLength={600}
          />
        </Field>
      </div>

      <div className="mt-5">
        <ConsentBox checked={consent} onChange={setConsent} error={errors.consent}>
          I understand that my details will be prepared into a message and{" "}
          <strong className="text-foreground">opened in WhatsApp</strong> for me to review and send to the
          school myself. Nothing is submitted or stored on this website.
        </ConsentBox>
      </div>

      <div className="mt-6 text-center">
        <CuteButton type="submit" variant="primary" className="w-full !py-4 text-lg sm:w-auto sm:!px-10">
          Send Admission Enquiry via WhatsApp 🌈
        </CuteButton>
      </div>
    </form>
  );
}
