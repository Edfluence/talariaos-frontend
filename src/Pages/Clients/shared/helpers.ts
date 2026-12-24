import type { TClientForm } from '@/schemas/clients';

export const emptyClientForm: TClientForm = {
  name: '',
  slug: '',
  contactEmail: '',
  phone: '',
  notes: '',
  status: 'ONBOARDING',
  triageMode: 'AUTO_APPROVE',
  maxReportsPerEndUserPerDay: 10,
  primaryColor: '#1976d2',
  accentColor: '#dc004e',
  companyName: '',
  logoUrl: ''
};

export const clientToForm = (client: TClientDetail): TClientForm => {
  const b = (client.branding as TClientBranding | null | undefined) ?? {};

  return {
    name: client.name,
    slug: client.slug,
    contactEmail: client.contactEmail ?? '',
    phone: client.phone ?? '',
    notes: client.notes ?? '',
    status: client.status,
    triageMode: client.triageMode,
    maxReportsPerEndUserPerDay: client.maxReportsPerEndUserPerDay,
    primaryColor: (b.primaryColor as string) ?? '',
    accentColor: (b.accentColor as string) ?? '',
    companyName: (b.companyName as string) ?? '',
    logoUrl: (b.logoUrl as string) ?? ''
  };
};

export const formToBranding = (form: TClientForm): TClientBranding => ({
  primaryColor: form.primaryColor || undefined,
  accentColor: form.accentColor || undefined,
  companyName: form.companyName || undefined,
  logoUrl: form.logoUrl || null
});

export const formToCreatePayload = (form: TClientForm): TCreateClientPayload => ({
  name: form.name,
  slug: form.slug,
  contactEmail: form.contactEmail || undefined,
  phone: form.phone || undefined,
  notes: form.notes || undefined,
  status: form.status,
  triageMode: form.triageMode,
  maxReportsPerEndUserPerDay: form.maxReportsPerEndUserPerDay,
  branding: formToBranding(form)
});

export const formToUpdatePayload = (form: TClientForm): TUpdateClientPayload => ({
  name: form.name,
  contactEmail: form.contactEmail || undefined,
  phone: form.phone || undefined,
  notes: form.notes || undefined,
  status: form.status,
  triageMode: form.triageMode,
  maxReportsPerEndUserPerDay: form.maxReportsPerEndUserPerDay,
  branding: formToBranding(form)
});
