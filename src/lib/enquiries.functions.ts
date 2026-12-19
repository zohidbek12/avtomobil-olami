import { createServerFn } from "@tanstack/react-start";

import { enquirySchema } from "./enquiry-schema";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("enquiries").insert({
      id,
      name: data.name,
      phone: data.phone,
      message: data.message,
      car_title: data.carTitle ?? null,
    });
    if (error) {
      console.error("enquiry insert failed", error.message);
      return { ok: false as const };
    }
    // A filled hidden field means a bot: stored, not emailed.
    if (data.trap) return { ok: true as const };

    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) {
      console.log("owner notification", JSON.stringify({ sent: false, reason: "no_api_key" }));
      return { ok: true as const };
    }
    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      {
        subject: "Avtoloyiha: yangi soʻrov",
        text: `Ism: ${data.name}\nTelefon: ${data.phone}\nMashina: ${data.carTitle ?? "koʻrsatilmagan"}\n\n${data.message}`,
      },
      { apiKey, idempotencyKey: `enquiry-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
