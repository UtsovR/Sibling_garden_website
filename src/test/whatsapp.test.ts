import { describe, expect, it } from "vitest";
import { admissionEnquiryMessage, generalEnquiryMessage, visitRequestMessage, whatsappUrl } from "@/lib/whatsapp";

describe("school WhatsApp enquiries", () => {
  it("uses the school's exact WhatsApp number and safely encodes a greeting", () => {
    expect(whatsappUrl("Hello from a parent & child")).toBe(
      "https://wa.me/917278303143?text=Hello%20from%20a%20parent%20%26%20child",
    );
  });

  it("includes the submitted admission details and omits blank optional fields", () => {
    const message = admissionEnquiryMessage({
      parentName: "Asha Roy",
      parentMobile: "9876543210",
      childName: "Riya Roy",
      childAgeDob: "3 years",
      programme: "Nursery",
    });

    expect(message).toContain("Parent Name: Asha Roy");
    expect(message).toContain("Child's Name: Riya Roy");
    expect(message).toContain("Programme: Nursery");
    expect(message).not.toContain("Admission Session:");
  });

  it("includes the requested visit date and clearly says the visit needs confirmation", () => {
    const message = visitRequestMessage({
      parentName: "Asha Roy",
      contactNumber: "9876543210",
      visitDate: "2026-11-20",
      visitTime: "Morning",
    });

    expect(message).toContain("Preferred Visit Date: 2026-11-20");
    expect(message).toContain("not an automatically confirmed appointment");
  });

  it("includes contact form details in the general enquiry message", () => {
    const message = generalEnquiryMessage({
      name: "Asha Roy",
      contactNumber: "9876543210",
      enquiryType: "Programme Details",
      message: "Could you share the current timings?",
    });

    expect(message).toContain("Name: Asha Roy");
    expect(message).toContain("Enquiry Type: Programme Details");
    expect(message).toContain("Could you share the current timings?");
  });
});