import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitEnquiry } from "@/lib/enquiries.functions";
import { enquirySchema } from "@/lib/enquiry-schema";

export function EnquiryForm({ carTitle }: { carTitle?: string }) {
  const send = useServerFn(submitEnquiry);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState("");
  const [done, setDone] = useState(false);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) setDone(true);
      else toast.error("Soʻrov yuborilmadi. Birozdan soʻng qayta urinib koʻring.");
    },
    onError: () => toast.error("Soʻrov yuborilmadi. Birozdan soʻng qayta urinib koʻring."),
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const parsed = enquirySchema.safeParse({
      name,
      phone,
      message,
      trap,
      ...(carTitle ? { carTitle } : {}),
    });
    if (!parsed.success) {
      toast.error("Ismingiz va telefon raqamingizni toʻgʻri kiriting.");
      return;
    }
    mutation.mutate({ data: parsed.data });
  }

  if (done) {
    return (
      <div role="status" className="rounded-lg border border-primary/50 bg-card p-6">
        <CheckCircle2 className="size-8 text-primary" />
        <p className="mt-3 text-lg font-semibold">Soʻrovingiz qabul qilindi</p>
        <p className="mt-1 text-sm text-muted-foreground">Rahmat! Siz bilan bogʻlanamiz.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="space-y-2">
        <Label htmlFor="enquiry-name">Ismingiz</Label>
        <Input
          id="enquiry-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          maxLength={100}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="enquiry-phone">Telefon raqam</Label>
        <Input
          id="enquiry-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          autoComplete="tel"
          placeholder="+998 90 123 45 67"
          maxLength={30}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="enquiry-message">Xabar (ixtiyoriy)</Label>
        <Textarea
          id="enquiry-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          maxLength={1000}
        />
      </div>
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
          />
        </label>
      </div>
      <Button type="submit" size="lg" className="w-full" disabled={mutation.isPending}>
        {mutation.isPending ? "Yuborilmoqda…" : "Soʻrov yuborish"}
      </Button>
    </form>
  );
}
