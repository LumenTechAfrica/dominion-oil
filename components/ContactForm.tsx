import { services } from "@/lib/content";

export function ContactForm() {
  return (
    <form className="grid gap-4 rounded bg-white p-6 shadow-corporate md:p-8">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-ink">
          Name
          <input className="rounded border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-ember" name="name" required />
        </label>
        <label className="grid gap-2 text-sm font-bold text-ink">
          Company
          <input className="rounded border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-ember" name="company" />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-ink">
          Email
          <input className="rounded border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-ember" name="email" type="email" required />
        </label>
        <label className="grid gap-2 text-sm font-bold text-ink">
          Phone
          <input className="rounded border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-ember" name="phone" type="tel" />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-bold text-ink">
        Service Required
        <select className="rounded border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-ember" name="service" defaultValue="">
          <option value="" disabled>
            Select a service
          </option>
          {services.map((service) => (
            <option key={service.title}>{service.title}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-sm font-bold text-ink">
        Message
        <textarea className="min-h-36 rounded border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-ember" name="message" required />
      </label>
      <button className="rounded bg-ember px-6 py-3 font-bold text-white transition hover:bg-red-700" type="submit">
        Submit Enquiry
      </button>
    </form>
  );
}
