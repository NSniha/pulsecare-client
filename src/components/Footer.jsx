import React from "react";
import { HeartPulse } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="container-pc py-10 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-pulse-700 text-white grid place-items-center">
              <HeartPulse size={18} />
            </span>
            <div className="font-extrabold">PulseCare</div>
          </div>
          <p className="text-sm text-zinc-600 mt-3">
            A modern platform to connect blood donors with urgent requests—fast, secure, and community-driven.
          </p>
        </div>
        <div>
          <div className="font-bold mb-3">Quick Links</div>
          <ul className="space-y-2 text-sm">
            <li><Link className="pc-link" to="/donation-requests">Donation Requests</Link></li>
            <li><Link className="pc-link" to="/search">Search Donors</Link></li>
            <li><Link className="pc-link" to="/register">Join as a Donor</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-bold mb-3">Contact</div>
          <p className="text-sm text-zinc-600">Hotline: <span className="font-semibold">+880 1XXX-XXXXXX</span></p>
          <p className="text-sm text-zinc-600 mt-2">Email: <span className="font-semibold">support@pulsecare.app</span></p>
        </div>
      </div>
      <div className="border-t border-zinc-200 py-4">
        <div className="container-pc text-xs text-zinc-500 flex items-center justify-between">
          <span>© {new Date().getFullYear()} PulseCare. All rights reserved.</span>
          <span className="hidden sm:inline">Designed for recruiter-friendly readability.</span>
        </div>
      </div>
    </footer>
  );
}
