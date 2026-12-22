import { useState } from "react";
import { PROGRAMMES } from "@/config/school";
import { visitRequestMessage, whatsappUrl } from "@/lib/whatsapp";
import { CuteButton } from "./shared";
import { ConsentBox, Field, INPUT_CLS, WhatsAppReady, isPhoneValid } from "./form-shared";
import { cn } from "@/lib/utils";

type Values = {
  parentName: string;
  contactNumber: string;
  visitDate: string;
  visitTime: string;
  childName: string;
  childAge: string;
  programme: string;
  visitors: string;
  message: string;
};
type Errors = Partial<Record<keyof Values | "consent", string>>;

const TIME_SLOTS = [
  "Morning (school will confirm exact time)",
  "Late Morning (school will confirm exact time)",
  "Afternoon (school will confirm exact time)",
];

export function SchoolVisitForm() {
  const today = new Date().toISOString().slice(0, 10);
  const [values, setValues] = useState<Values>({
    parentName: "",
    contactNumber: "",
    visitDate: "",
    visitTime: "",
    childName: "",
    childAge: "",
    programme: "",
    visitors: "",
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
    if (!values.parentName.trim()) e.parentName = "Please tell us your name";
    if (!isPhoneValid(values.contactNumber)) e.contactNumber = "Please enter a valid mobile number";
    if (!values.visitDate) e.visitDate = "Please pick a date for your visit";
    else if (values.visitDate < today) e.visitDate = "Please choose today or a future date";
    if (!values.visitTime) e.visitTime = "Please pick a preferred time";
    if (!consent) e.consent = "Please tick this box so we know you're happy to continue";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const msg = visitRequestMessage({
      parentName: values.parentName,
      contactNumber: values.contactNumber,
      childName: values.childName,
      childAge: values.childAge,
      programme: values.programme,
      visitDate: values.visitDate,
      visitTime: values.visitTime,
      visitors: values.visitors,
      message: values.message,
    });
    setMessage(msg);
    window.open(whatsappUrl(msg), "_blank", "noopener,noreferrer");
  };

  if (message) {
    return (
      <WhatsAppReady
        message={message}
        heading="Your Visit Request is Ready!"
        onBack={() => setMessage(null)}
      />
    );
  }

  return (
    <form onSubmit={submit} noValidate className="sticker relative p-6 sm:p-8">
      <div className="mb-6 text-center">
        <div className="mb-2 text-4xl">🏫</div>
        <h3 className="font-display text-2xl font-semibold text-foreground">Book a School Visit</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Come see our happy little world! The school will confirm the exact time on WhatsApp.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Parent/Guardian Full Name" required error={errors.parentName}>
          <input
            className={INPUT_CLS}
            value={values.parentName}
            onChange={set("parentName")}
            placeholder="e.g. Rahul Das"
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
        <Field
          label="Preferred Visit Date"
          required
          error={errors.visitDate}
          hint="Visits can only be requested for today or a future date"
        >
          <input type="date" min={today} className={INPUT_CLS} value={values.visitDate} onChange={set("visitDate")} />
        </Field>
        <Field
          label="Preferred Visit Time"
          required
          error={errors.visitTime}
          hint="The school will confirm the actual timing"
        >
          <select className={INPUT_CLS} value={values.visitTime} onChange={set("visitTime")}>
            <option value="">Choose a time…</option>
            {TIME_SLOTS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Child's Name" hint="Optional">
          <input
            className={INPUT_CLS}
            value={values.childName}
            onChange={set("childName")}
            placeholder="e.g. Kiara Das"
          />
        </Field>
        <Field label="Child's Age" hint="Optional">
          <input
            className={INPUT_CLS}
            value={values.childAge}
            onChange={set("childAge")}
            placeholder="e.g. 3 years"
            inputMode="numeric"
          />
        </Field>
        <Field label="Programme Interested In" hint="Optional">
          <select className={INPUT_CLS} value={values.programme} onChange={set("programme")}>
            <option value="">Not sure yet / just visiting</option>
            {PROGRAMMES.map((p) => (
              <option key={p.id} value={p.name}>
                {p.emoji} {p.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Number of Visitors" hint="Optional">
          <select className={INPUT_CLS} value={values.visitors} onChange={set("visitors")}>
            <option value="">Choose…</option>
            {["1", "2", "3", "4", "5+"].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Additional Message" hint="Optional" className="sm:col-span-2">
          <textarea
            className={cn(INPUT_CLS, "min-h-24 resize-y")}
            value={values.message}
            onChange={set("message")}
            placeholder="Anything we should know before your visit?"
            maxLength={600}
          />
        </Field>
      </div>

      <div className="mt-5">
        <ConsentBox checked={consent} onChange={setConsent} error={errors.consent}>
          I understand this is a <strong className="text-foreground">visit request, not a confirmed
          appointment</strong> — the school will confirm arrangements with me on WhatsApp. My details will
          be opened in WhatsApp for me to review and send; nothing is stored on this website.
        </ConsentBox>
      </div>

      <div className="mt-6 text-center">
        <CuteButton type="submit" variant="mint" className="w-full !py-4 text-lg sm:w-auto sm:!px-10">
          Request School Visit via WhatsApp 🧸
        </CuteButton>
      </div>
    </form>
  );
}
