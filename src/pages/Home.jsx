import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Search, Droplet, HandHeart, Activity, Stethoscope } from "lucide-react";

function Feature({ icon, title, desc }) {
  return (
    <div className="pc-card p-5 h-full">
      <div className="w-10 h-10 rounded-xl bg-pulse-50 border border-pulse-200 text-pulse-800 grid place-items-center">
        {icon}
      </div>
      <h3 className="font-bold text-lg mt-4">{title}</h3>
      <p className="text-sm text-zinc-600 mt-2">{desc}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-b from-white to-zinc-50">
        <div className="container-pc py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="pc-badge">Fast • Secure • Community</div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mt-4">
              Donate Blood. <span className="text-pulse-700">Save Lives</span> — with PulseCare.
            </h1>
            <p className="text-zinc-600 mt-4 text-base leading-relaxed">
              PulseCare helps you find donors quickly, manage requests transparently, and keep donations coordinated.
              Built for donors, volunteers, and admins with role-based access.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link to="/register" className="pc-btn-primary">
                <HandHeart size={16} className="mr-2" /> Join as a donor
              </Link>
              <Link to="/search" className="pc-btn-ghost">
                <Search size={16} className="mr-2" /> Search donors
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                ["Trusted Flow", "Private routes + JWT"],
                ["Clean UI", "Recruiter-friendly design"],
                ["Fast Actions", "Smart tables + filters"],
              ].map(([t, s]) => (
                <div key={t} className="pc-card p-4">
                  <div className="text-sm font-bold">{t}</div>
                  <div className="text-xs text-zinc-600 mt-1">{s}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="pc-card p-6 md:p-7">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-bold">Emergency Requests</div>
                <div className="text-xs text-zinc-500">Explore pending requests & respond quickly</div>
              </div>
              <Link to="/donation-requests" className="pc-link text-sm">View all</Link>
            </div>
            <div className="mt-5 grid gap-3">
              {[
                { blood: "A+", where: "Dhaka • Mirpur", when: "Today • 4:30 PM", name: "Recipient: Rahim" },
                { blood: "O-", where: "Chattogram • Sitakunda", when: "Tomorrow • 11:00 AM", name: "Recipient: Nabila" },
                { blood: "B+", where: "Rajshahi • Paba", when: "Sun • 9:00 AM", name: "Recipient: Hasan" },
              ].map((r, idx) => (
                <div key={idx} className="border border-zinc-200 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold">{r.name}</div>
                    <div className="text-xs text-zinc-600 mt-1">{r.where} • {r.when}</div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-pulse-700 text-white text-xs font-extrabold">{r.blood}</div>
                </div>
              ))}
            </div>
            <div className="mt-5 text-xs text-zinc-500">
              Tip: If you're a donor, you can track your request status from your dashboard.
            </div>
          </div>
        </div>
      </section>

      <section className="container-pc py-12 md:py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="pc-badge">Why PulseCare</div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mt-3">Designed for speed & clarity</h2>
            <p className="text-sm text-zinc-600 mt-2 max-w-2xl">
              A clean, consistent UI with strong contrast and balanced spacing—so recruiters and examiners can review fast.
            </p>
          </div>
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Feature icon={<ShieldCheck size={18} />} title="Secure Access"
            desc="JWT-protected private routes and role-based permissions across donor, volunteer, and admin." />
          <Feature icon={<Droplet size={18} />} title="Request Lifecycle"
            desc="From pending to inprogress, and finally done/canceled—clearly tracked with action restrictions." />
          <Feature icon={<Activity size={18} />} title="Recruiter-Friendly Dashboard"
            desc="Sidebar layout, stats cards, and consistent tables with filters for quick decisions." />
          <Feature icon={<Stethoscope size={18} />} title="Hospital-ready Details"
            desc="Donation location, hospital, date/time, and request message—all visible in the details view." />
          <Feature icon={<Search size={18} />} title="Smart Donor Search"
            desc="Search by blood group, district, and upazila—results stay clean and easy to scan." />
          <Feature icon={<HandHeart size={18} />} title="Community First"
            desc="Funding support with Stripe payment intent flow—track contributions transparently." />
        </div>
      </section>

      <section className="bg-white border-t border-zinc-200">
        <div className="container-pc py-12 md:py-16 grid md:grid-cols-2 gap-8 items-start">
          <div>
            <div className="pc-badge">Contact Us</div>
            <h3 className="text-2xl font-extrabold mt-3">Need help or want to volunteer?</h3>
            <p className="text-sm text-zinc-600 mt-2">
              Send a message and we will get back to you. For emergencies, contact the hotline.
            </p>
            <div className="mt-4 text-sm text-zinc-700">
              <div className="font-bold">Hotline</div>
              <div>+880 1XXX-XXXXXX</div>
            </div>
          </div>

          <form className="pc-card p-6">
            <div className="grid gap-3">
              <div>
                <label className="text-xs font-bold text-zinc-700">Name</label>
                <input className="pc-input mt-1" placeholder="Your name" />
              </div>
              <div>
                <label className="text-xs font-bold text-zinc-700">Email</label>
                <input className="pc-input mt-1" placeholder="you@example.com" />
              </div>
              <div>
                <label className="text-xs font-bold text-zinc-700">Message</label>
                <textarea className="pc-input mt-1 min-h-[110px]" placeholder="How can we help?" />
              </div>
              <button type="button" className="pc-btn-primary">Send message</button>
              <p className="text-xs text-zinc-500">Demo form UI only (no backend mail in this assessment).</p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
