import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container-pc py-16">
      <div className="pc-card p-8 text-center">
        <div className="pc-badge inline-flex">404</div>
        <h1 className="text-3xl font-extrabold mt-4">Page not found</h1>
        <p className="text-sm text-zinc-600 mt-2">The page you’re looking for doesn’t exist.</p>
        <div className="mt-6">
          <Link className="pc-btn-primary" to="/">Go home</Link>
        </div>
      </div>
    </div>
  );
}
