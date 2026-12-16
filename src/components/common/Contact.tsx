"use client";

import { Icon } from "@iconify/react";
import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import type { ContactChannel, ContactSubject } from "@/types";
import { cn } from "@/lib/utils";

const CHANNEL_ICONS: Record<ContactChannel["kind"], string> = {
  email: "solar:letter-linear",
  phone: "solar:phone-linear",
  whatsapp: "solar:chat-round-dots-linear",
  address: "solar:map-point-linear",
};

export interface ContactProps {
  channels: ContactChannel[];
  /** Objets proposés (voir data/contact.ts). */
  subjects: ContactSubject[];
  /** Clé de l'objet présélectionné (ex. « presse »). */
  defaultSubject?: string;
  /**
   * Adresse de destination. Sans backend, le formulaire prépare un e-mail dans la messagerie
   * du visiteur. Sans adresse, il reste désactivé (aucun envoi simulé).
   */
  recipientEmail?: string;
  className?: string;
}

const field = "tf-input aria-[invalid=true]:border-destructive disabled:opacity-60";
const label = "block font-mono text-[10.5px] tracking-[0.12em] text-muted-foreground uppercase";

/** Message d'erreur d'un champ, relié par aria-describedby. */
function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-destructive">
      {message}
    </p>
  );
}

/** Coordonnées + formulaire de contact accessible (libellés, erreurs annoncées). */
export function Contact({ channels, subjects, defaultSubject, recipientEmail, className }: ContactProps) {
  const uid = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const disabled = !recipientEmail;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = Object.fromEntries(["name", "email", "subject", "message"].map((k) => [k, String(data.get(k) ?? "").trim()]));
    const next: Record<string, string> = {};
    if (!values.name) next.name = "Indiquez votre nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Indiquez une adresse e-mail valide.";
    if (values.message.length < 10) next.message = "Votre message doit contenir au moins 10 caractères.";
    setErrors(next);
    if (Object.keys(next).length > 0 || !recipientEmail) return;

    const body = `${values.message}\n\n${values.name} (${values.email})`;
    window.location.href = `mailto:${recipientEmail}?subject=${encodeURIComponent(`[Site] ${values.subject}`)}&body=${encodeURIComponent(body)}`;
  }

  const errorId = (name: string) => `${uid}-${name}-error`;
  const fieldProps = (name: string) => ({
    id: `${uid}-${name}`,
    name,
    disabled,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? errorId(name) : undefined,
  });
  const errorText = (name: string) => <FieldError id={errorId(name)} message={errors[name]} />;

  return (
    <div className={cn("grid border border-border lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]", className)}>
      <div className="tone-dark relative bg-background p-8 text-foreground md:p-12">
        <p className="eyebrow mb-6 flex items-center gap-3 text-white/70">
          <span aria-hidden className="h-px w-8 bg-current" />
          Nous contacter
        </p>
        <p className="font-display text-[clamp(2.6rem,1.8rem+2.4vw,3.75rem)] leading-[0.95] text-white uppercase">
          Écrivez au
          <br />
          comité
        </p>
        {channels.length > 0 ? (
          <ul className="mt-10 border-t border-white/15">
            {channels.map((channel) => (
              <li key={channel.value} className="flex gap-4 border-b border-white/15 py-5">
                <Icon icon={CHANNEL_ICONS[channel.kind]} aria-hidden className="mt-1 size-5 shrink-0 text-white/80" />
                <span>
                  <span className="block font-mono text-[10px] tracking-[0.12em] text-white/60 uppercase">{channel.label}</span>
                  {channel.href ? (
                    <a href={channel.href} className="text-white hover:text-laterite-400">
                      {channel.value}
                    </a>
                  ) : (
                    <span className="text-white">{channel.value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 font-mono text-[11.5px] leading-[1.8] tracking-[0.04em] text-white/75 uppercase">
            Les coordonnées officielles du comité d&apos;organisation seront publiées prochainement.
          </p>
        )}
      </div>

      <form noValidate onSubmit={handleSubmit} className="grid content-start gap-x-8 gap-y-7 bg-card p-8 md:grid-cols-2 md:p-12" aria-describedby={disabled ? `${uid}-disabled` : undefined}>
        <div className="flex items-baseline justify-between gap-4 md:col-span-2">
          <p className="font-display text-3xl heading-color uppercase">Envoyer un message</p>
          <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">* obligatoire</p>
        </div>
        {disabled && (
          <p id={`${uid}-disabled`} className="flex items-start gap-2 border-l-2 border-laterite-400 bg-muted/60 p-4 text-sm md:col-span-2">
            <Icon icon="solar:info-circle-linear" aria-hidden className="mt-0.5 size-4 shrink-0 text-laterite-400" />
            Le formulaire sera activé dès que l&apos;adresse officielle du comité sera configurée.
          </p>
        )}
        <div>
          <label htmlFor={`${uid}-name`} className={label}>Nom complet *</label>
          <input {...fieldProps("name")} autoComplete="name" placeholder="Votre nom" className={field} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={label}>E-mail *</label>
          <input {...fieldProps("email")} type="email" autoComplete="email" placeholder="vous@exemple.com" className={field} />
          {errorText("email")}
        </div>
        <div className="md:col-span-2">
          <label htmlFor={`${uid}-subject`} className={label}>Objet</label>
          <select
            {...fieldProps("subject")}
            className={field}
            defaultValue={subjects.find((subject) => subject.key === defaultSubject)?.label ?? subjects[0]?.label}
          >
            {subjects.map((subject) => (
              <option key={subject.key}>{subject.label}</option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <label htmlFor={`${uid}-message`} className={label}>Message *</label>
          <textarea {...fieldProps("message")} rows={4} placeholder="Votre message…" className={field} />
          {errorText("message")}
        </div>
        <div className="md:col-span-2">
          <Button type="submit" disabled={disabled}>
            Envoyer le message
            <Icon icon="solar:plain-2-linear" aria-hidden />
          </Button>
        </div>
      </form>
    </div>
  );
}
