'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, AlertCircle, Loader2, Paperclip } from 'lucide-react';

const schema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  mobile: z.string().min(7, 'Please enter a valid mobile number'),
  email: z.string().email('Please enter a valid email address'),
  productCategory: z.string().min(2, 'Please select a product category'),
  specificProduct: z.string().optional(),
  quantity: z.string().optional(),
  deliveryLocation: z.string().min(2, 'Please enter your delivery location'),
  message: z.string().optional(),
  website: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof schema>;

export function EnquiryForm({
  defaultCategory = '',
  defaultProduct = '',
  compact = false,
}: {
  defaultCategory?: string;
  defaultProduct?: string;
  compact?: boolean;
}) {
  const [attachment, setAttachment] = useState<File | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      productCategory: defaultCategory || 'Timber (Round Logs)',
      specificProduct: defaultProduct || '',
    },
  });

  const onSubmit = async (values: FormValues) => {
    setServerError(null);
    setSuccessMsg(null);
    try {
      const fd = new FormData();
      Object.entries(values).forEach(([k, v]) => {
        if (v !== undefined) fd.append(k, v);
      });
      if (attachment) fd.append('attachment', attachment);

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || 'Unable to submit your enquiry. Please try again.');
        return;
      }
      setSuccessMsg(data.message || 'Your enquiry has been submitted.');
      setAttachment(null);
      reset();
    } catch {
      setServerError('Network error while sending your enquiry. Please call us directly.');
    }
  };

  return (
    <form
      id="enquiry-form"
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-sm border border-[#494331]/20 bg-[#EAECE7] p-6 sm:p-10 space-y-5"
    >
      <div>
        <p className="label-eyebrow text-[#878472]">Product Enquiry &amp; Quotation</p>
        <h2 className="font-display text-3xl sm:text-4xl text-[#494331] mt-1">
          Request a Quote
        </h2>
      </div>

      {successMsg && (
        <div className="flex items-start gap-3 rounded-sm border border-[#494331]/30 bg-[#DCE0D9] p-4 text-sm text-[#222222]">
          <CheckCircle2 className="h-5 w-5 text-[#494331] shrink-0 mt-0.5" />
          <p>{successMsg}</p>
        </div>
      )}

      {serverError && (
        <div className="flex items-start gap-3 rounded-sm border border-red-800/30 bg-red-50 p-4 text-sm text-red-900">
          <AlertCircle className="h-5 w-5 text-red-800 shrink-0 mt-0.5" />
          <p>{serverError}</p>
        </div>
      )}

      {/* Honeypot */}
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register('website')} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            {...register('fullName')}
            className="w-full rounded-sm border border-[#494331]/25 bg-[#DCE0D9]/60 px-3.5 py-2.5 text-sm text-[#222222] focus:outline-none focus:border-[#494331]"
            placeholder="Your name"
          />
          {errors.fullName && <p className="text-xs text-red-800 mt-1">{errors.fullName.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-1.5">
            Mobile Number *
          </label>
          <input
            type="tel"
            {...register('mobile')}
            className="w-full rounded-sm border border-[#494331]/25 bg-[#DCE0D9]/60 px-3.5 py-2.5 text-sm text-[#222222] focus:outline-none focus:border-[#494331]"
            placeholder="+91 ..."
          />
          {errors.mobile && <p className="text-xs text-red-800 mt-1">{errors.mobile.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            {...register('email')}
            className="w-full rounded-sm border border-[#494331]/25 bg-[#DCE0D9]/60 px-3.5 py-2.5 text-sm text-[#222222] focus:outline-none focus:border-[#494331]"
            placeholder="you@example.com"
          />
          {errors.email && <p className="text-xs text-red-800 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-1.5">
            Product Category *
          </label>
          <select
            {...register('productCategory')}
            className="w-full rounded-sm border border-[#494331]/25 bg-[#DCE0D9]/60 px-3.5 py-2.5 text-sm text-[#222222] focus:outline-none focus:border-[#494331]"
          >
            <option value="Timber (Round Logs)">Timber (Round Logs)</option>
            <option value="Wooden Planks (Sawn Sizes)">Wooden Planks (Sawn Sizes)</option>
            <option value="Construction Materials">Construction Materials</option>
            <option value="Shuttering Plywood & Readyboards">Shuttering Plywood &amp; Readyboards</option>
            <option value="Sawmill Cutting Services">Sawmill Cutting Services</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-1.5">
            Specific Product / Species
          </label>
          <input
            type="text"
            {...register('specificProduct')}
            className="w-full rounded-sm border border-[#494331]/25 bg-[#DCE0D9]/60 px-3.5 py-2.5 text-sm text-[#222222] focus:outline-none focus:border-[#494331]"
            placeholder="e.g., Teakwood 1st Grade, Readyboards 34 kg"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-1.5">
            Required Quantity
          </label>
          <input
            type="text"
            {...register('quantity')}
            className="w-full rounded-sm border border-[#494331]/25 bg-[#DCE0D9]/60 px-3.5 py-2.5 text-sm text-[#222222] focus:outline-none focus:border-[#494331]"
            placeholder="e.g., 50 sheets / custom CFT"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-1.5">
          Delivery Location *
        </label>
        <input
          type="text"
          {...register('deliveryLocation')}
          className="w-full rounded-sm border border-[#494331]/25 bg-[#DCE0D9]/60 px-3.5 py-2.5 text-sm text-[#222222] focus:outline-none focus:border-[#494331]"
          placeholder="City / Area (e.g., Mysuru, Bengaluru)"
        />
        {errors.deliveryLocation && (
          <p className="text-xs text-red-800 mt-1">{errors.deliveryLocation.message}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-1.5">
          Message / Size List
        </label>
        <textarea
          rows={compact ? 2 : 4}
          {...register('message')}
          className="w-full rounded-sm border border-[#494331]/25 bg-[#DCE0D9]/60 px-3.5 py-2.5 text-sm text-[#222222] focus:outline-none focus:border-[#494331]"
          placeholder="Share required sizes, grade preference, or delivery timeline..."
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#494331] mb-1.5">
          Optional Attachment (PDF / Photo, max 5 MB)
        </label>
        <label className="flex items-center gap-2.5 rounded-sm border border-dashed border-[#494331]/35 bg-[#DCE0D9]/40 px-4 py-3 text-xs text-[#494331] cursor-pointer hover:bg-[#DCE0D9]/70 transition">
          <Paperclip className="h-4 w-4" />
          <span>{attachment ? attachment.name : 'Attach size list or reference drawing (optional)'}</span>
          <input
            type="file"
            accept=".pdf,image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => setAttachment(e.target.files?.[0] || null)}
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#494331] text-[#DCE0D9] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#222222] disabled:opacity-60 transition"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {isSubmitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
      </button>
    </form>
  );
}
