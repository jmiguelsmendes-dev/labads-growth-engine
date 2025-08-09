import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useEffect, useMemo, useState } from "react";
import { toast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Informe seu nome"),
  email: z.string().email("E-mail inválido"),
  phone: z.string().min(8, "Telefone inválido"),
  company: z.string().min(2, "Informe a empresa"),
  spend: z.string().min(1, "Selecione uma faixa"),
  consent: z.boolean().refine((v) => v === true, { message: "Necessário aceitar" }),
  // Hidden fields
  utm_source: z.string().optional(),
  utm_medium: z.string().optional(),
  utm_campaign: z.string().optional(),
  utm_term: z.string().optional(),
  utm_content: z.string().optional(),
  referrer: z.string().optional(),
  extra_field: z.string().optional(), // honeypot
});

const SPEND_OPTIONS = [
  { value: "<5k", label: "Menos de R$ 5 mil/mês" },
  { value: "5-20k", label: "R$ 5–20 mil/mês" },
  { value: "20-100k", label: "R$ 20–100 mil/mês" },
  { value: ">100k", label: "Acima de R$ 100 mil/mês" },
];

const LeadForm = () => {
  const [submitting, setSubmitting] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      spend: "",
      consent: false,
      utm_source: "",
      utm_medium: "",
      utm_campaign: "",
      utm_term: "",
      utm_content: "",
      referrer: "",
      extra_field: "",
    },
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const patch: Partial<z.infer<typeof formSchema>> = {
      utm_source: params.get("utm_source") || undefined,
      utm_medium: params.get("utm_medium") || undefined,
      utm_campaign: params.get("utm_campaign") || undefined,
      utm_term: params.get("utm_term") || undefined,
      utm_content: params.get("utm_content") || undefined,
      referrer: document.referrer || undefined,
    };
    form.reset({ ...form.getValues(), ...patch });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (values.extra_field) return; // honeypot
    try {
      setSubmitting(true);
      // Tracking event
      window.dataLayer = window.dataLayer || [];
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "lead_form_submit", lead: { ...values, extra_field: undefined } });
      toast({ title: "Recebemos seus dados!", description: "Em breve entraremos em contato para agendar." });
      // Simulate success
      form.reset({ ...form.getValues(), name: "", email: "", phone: "", company: "", spend: "", consent: false });
    } catch (e) {
      toast({ title: "Algo deu errado", description: "Tente novamente em instantes." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="agenda" className="py-14">
      <div id="lead-form" className="container">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Agende seu diagnóstico gratuito</h2>
            <p className="mt-2 text-muted-foreground">30 minutos para entender seu cenário e apontar ganhos rápidos. Respeitamos sua privacidade. Seus dados não serão compartilhados.</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>• Duração: 30 minutos (online)</li>
              <li>• Perfil: PMEs e startups que já investem em mídia</li>
              <li>• Vagas limitadas por semana</li>
            </ul>
          </div>
          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome</FormLabel>
                      <FormControl><Input placeholder="Seu nome" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="company" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Empresa</FormLabel>
                      <FormControl><Input placeholder="Sua empresa" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                      <FormLabel>E-mail</FormLabel>
                      <FormControl><Input placeholder="voce@empresa.com" type="email" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="phone" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Telefone</FormLabel>
                      <FormControl><Input placeholder="(11) 99999-9999" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="spend" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gasto mensal em mídia</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {SPEND_OPTIONS.map((o) => (
                          <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="consent" render={({ field }) => (
                  <FormItem className="flex items-start gap-3">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <div>
                      <FormLabel>Concordo em ser contatado(a)</FormLabel>
                      <p className="text-xs text-muted-foreground">Respeitamos sua privacidade. Seus dados não serão compartilhados.</p>
                    </div>
                    <FormMessage />
                  </FormItem>
                )} />

                {/* Hidden fields */}
                <input type="hidden" {...form.register("utm_source")} />
                <input type="hidden" {...form.register("utm_medium")} />
                <input type="hidden" {...form.register("utm_campaign")} />
                <input type="hidden" {...form.register("utm_term")} />
                <input type="hidden" {...form.register("utm_content")} />
                <input type="hidden" {...form.register("referrer")} />
                <input type="text" className="hidden" aria-hidden tabIndex={-1} autoComplete="off" {...form.register("extra_field")} />

                <Button type="submit" variant="cta" size="xl" className="w-full" disabled={submitting}>
                  {submitting ? "Enviando..." : "Enviar e Agendar"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadForm;
