import React from 'react';

// Single-file React component for a simple, smooth UI landing page
// Built with Tailwind CSS utility classes (ensure Tailwind is set up in your project)

export default function PythonByRajat() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900 font-sans">
      <header className="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold tracking-tight">Python by Rajat</h1>
        <nav className="space-x-6 text-sm text-slate-600">
          <a href="#services" className="hover:text-slate-900">Services</a>
          <a href="#about" className="hover:text-slate-900">About</a>
          <a href="#contact" className="hover:text-slate-900">Contact</a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-6">
        <section className="rounded-2xl p-10 shadow-lg bg-white flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h2 className="text-4xl font-bold mb-3">Learn Python with Rajat Mishra</h2>
            <p className="text-slate-600 mb-6">Practical, clear, aur friendly teaching — from basics to real projects. Online & offline classes, mock tests, interview prep, aur freelance guidance.</p>
            <div className="flex gap-3">
              <a href="#contact" className="inline-block px-6 py-3 bg-sky-600 text-white rounded-lg shadow hover:bg-sky-700">Book a Trial</a>
              <a href="#services" className="inline-block px-6 py-3 border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50">See Services</a>
            </div>
          </div>
          <div className="w-48 h-48 bg-gradient-to-tr from-sky-100 to-sky-50 rounded-xl flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl font-semibold">Rajat Mishra</div>
              <div className="text-sm text-slate-600">Python Teacher</div>
            </div>
          </div>
        </section>

        <section id="services" className="mt-10 grid gap-6 md:grid-cols-3">
          <ServiceCard title="Basics & Crash Course" desc="Syntax, data types, control flow, functions — short and strong foundation." />
          <ServiceCard title="Projects & Portfolio" desc="Build 5+ mini projects (web, automation, data) to show employers." />
          <ServiceCard title="Interview & Job Prep" desc="DSA basics, coding interview practice, resume review, mock interviews." />
          <ServiceCard title="Exam & School Coaching" desc="School/college syllabus friendly, Hindi/English instruction." />
          <ServiceCard title="Freelance/Gig Setup" desc="How to get clients, price projects, and deliver professionally." />
          <ServiceCard title="Custom Coaching" desc="One-to-one mentorship, flexible timing, and weekend batches." />
        </section>

        <section id="about" className="mt-12 bg-white p-6 rounded-lg shadow">
          <h3 className="text-2xl font-semibold mb-3">About Rajat</h3>
          <p className="text-slate-600">Main Rajat Mishra — simple, practical teacher. Focus on real work, low-cost solutions, aur clear explanations in Hindi/English (Romanized). Students se hands-on projects and results matter zyada.</p>
        </section>

        <section id="contact" className="mt-8 p-6 rounded-lg bg-gradient-to-r from-white to-slate-50 border border-slate-100">
          <h4 className="text-xl font-semibold mb-4">Contact & Booking</h4>
          <form className="grid gap-3 md:grid-cols-2">
            <input placeholder="Full name" className="p-3 border rounded" />
            <input placeholder="Phone / WhatsApp" className="p-3 border rounded" />
            <input placeholder="Email (optional)" className="p-3 border rounded md:col-span-2" />
            <textarea placeholder="Message (batch, timing, questions)" className="p-3 border rounded md:col-span-2" />
            <button type="button" className="px-5 py-3 bg-sky-600 text-white rounded md:col-span-2">Send Message</button>
          </form>
          <p className="mt-4 text-sm text-slate-500">Tip: Link this form to WhatsApp or email handler for quick replies.</p>
        </section>

        <footer className="mt-10 py-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Rajat Mishra — Python by Rajat. Built with simplicity.
        </footer>
      </main>
    </div>
  );
}

function ServiceCard({ title, desc }) {
  return (
    <div className="p-5 bg-white rounded-xl shadow-sm border border-slate-100">
      <h5 className="font-semibold mb-2">{title}</h5>
      <p className="text-sm text-slate-600">{desc}</p>
    </div>
  );
}
