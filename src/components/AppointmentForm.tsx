import { useState } from 'react';
import type { FormEvent, ReactElement } from 'react';
import { supabase } from '@/lib/supabase';
import { DOCTORS } from '@/data/site';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function AppointmentForm(): ReactElement {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'submitting') return;
    const form = e.currentTarget;
    const fd = new FormData(form);

    const fullName = String(fd.get('full_name') ?? '').trim();
    const phone = String(fd.get('phone') ?? '').trim();
    const doctor = String(fd.get('doctor') ?? '').trim();
    const preferredDate = String(fd.get('preferred_date') ?? '').trim();
    const message = String(fd.get('message') ?? '').trim();

    if (!fullName || !phone || !doctor || !preferredDate) {
      setStatus('error');
      setErrorMsg('Please fill in your name, phone number, doctor and preferred date.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    const { error } = await supabase.from('appointments').insert({
      full_name: fullName,
      phone,
      doctor,
      preferred_date: preferredDate,
      message: message || null,
    });

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong while sending your request. Please call us instead.');
      return;
    }

    form.reset();
    setStatus('success');
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-forest-200 bg-forest-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-forest-600" />
        <h3 className="mt-4 font-serif text-2xl font-bold text-forest-900">Request received</h3>
        <p className="mt-2 text-sm leading-relaxed text-forest-800/80">
          Thank you — your appointment request has been sent. Our team will call you back on the
          number you provided to confirm the time.
        </p>
        <button onClick={() => setStatus('idle')} className="btn-outline mt-6 !px-6 !py-2.5 !text-xs">
          Book Another Appointment
        </button>
      </div>
    );
  }

  const today = new Date().toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="af-name" className="input-label">
            Full Name
          </label>
          <input id="af-name" name="full_name" type="text" required placeholder="Your full name" className="input-field" />
        </div>
        <div>
          <label htmlFor="af-phone" className="input-label">
            Phone Number
          </label>
          <input id="af-phone" name="phone" type="tel" required placeholder="Your phone number" className="input-field" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="af-doctor" className="input-label">
            Doctor
          </label>
          <select id="af-doctor" name="doctor" required defaultValue="" className="input-field">
            <option value="" disabled>
              Choose a doctor
            </option>
            {DOCTORS.map((d) => (
              <option key={d.slug} value={d.name}>
                {d.name} — {d.roles[0]}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet — please advise</option>
          </select>
        </div>
        <div>
          <label htmlFor="af-date" className="input-label">
            Preferred Date
          </label>
          <input id="af-date" name="preferred_date" type="date" required min={today} className="input-field" />
        </div>
      </div>

      <div>
        <label htmlFor="af-message" className="input-label">
          Message <span className="font-normal normal-case text-sage-500">(optional)</span>
        </label>
        <textarea
          id="af-message"
          name="message"
          rows={4}
          placeholder="Tell us briefly why you are visiting"
          className="input-field resize-none"
        />
      </div>

      {status === 'error' && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {errorMsg}
        </div>
      )}

      <button type="submit" disabled={status === 'submitting'} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70">
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Request Appointment
          </>
        )}
      </button>
      <p className="text-center text-xs text-sage-600">
        We will call you back to confirm the exact time. For urgent concerns, please call us directly.
      </p>
    </form>
  );
}
