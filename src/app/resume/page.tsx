import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PrintResumeButton } from "./print-button";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Kshitij Awaghad — Frontend & MERN Stack Developer.",
  alternates: { canonical: "/resume" },
};

const skillGroups = [
  { label: "Frontend", items: ["React.js", "Next.js (App Router)", "Tailwind CSS", "JavaScript (ES6+)", "TypeScript", "HTML5, CSS3"] },
  { label: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { label: "Database", items: ["MongoDB"] },
  { label: "Tools & Platforms", items: ["Git & GitHub", "Vite", "VS Code", "npm"] },
];

export default function ResumePage() {
  return (
    <article className="section-rule" aria-labelledby="resume-heading">
      <div className="panel-padding flex flex-wrap items-center justify-between gap-3 border-b border-border py-4 print:hidden">
        <Link href="/#overview" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft aria-hidden="true" className="size-4" /> Back to portfolio
        </Link>
        <PrintResumeButton />
      </div>

      <header className="panel-padding space-y-2 border-b border-border py-6">
        <h1 id="resume-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">Kshitij Awaghad</h1>
        <p className="font-mono text-xs text-muted-foreground sm:text-sm">
          Pune, Maharashtra, India · kshitijawaghad255@gmail.com · +91-9322213788
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
          <a href="https://k5hitij.dev.vercel.app" className="underline decoration-border underline-offset-4 hover:text-foreground">k5hitij.dev.vercel.app</a>
          <a href="https://github.com/KshitijAwaghad" className="underline decoration-border underline-offset-4 hover:text-foreground">github.com/KshitijAwaghad</a>
          <a href="https://www.linkedin.com/in/kshitijawaghad" className="underline decoration-border underline-offset-4 hover:text-foreground">linkedin.com/in/kshitijawaghad</a>
        </p>
      </header>

      <div className="divide-y divide-border text-sm leading-relaxed">
        <section className="panel-padding space-y-2 py-5">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">Professional Summary</h2>
          <p className="text-muted-foreground">
            Detail-oriented and performance-driven Frontend &amp; MERN Stack Developer currently pursuing B.E. in Electronics and Computer Engineering with hands-on experience building scalable web applications using Next.js, React, and Tailwind CSS. Experienced in developing AI-simulated frontend systems, optimized UI architectures, and modern portfolio-grade applications. Passionate about building clean, maintainable, and production-ready applications.
          </p>
        </section>

        <section className="panel-padding space-y-2 py-5">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">Education</h2>
          <div>
            <p className="font-medium">Bachelor of Engineering (B.E.) — Electronics and Computer Engineering</p>
            <p className="text-muted-foreground">Zeal College of Engineering and Research, Pune</p>
            <p className="mt-0.5 font-mono text-xs text-muted-foreground">CGPA: 6.71 · Currently in Final Year</p>
          </div>
        </section>

        <section className="panel-padding space-y-3 py-5">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">Technical Skills</h2>
          <dl className="grid gap-3 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <dt className="font-medium">{group.label}</dt>
                <dd className="text-muted-foreground">{group.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="panel-padding space-y-2 py-5">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">Internship Experience</h2>
          <p className="font-medium">MERN Stack Developer Intern — Techsonix Solutions</p>
          <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
            <li>Developed full-stack web modules using MongoDB, Express.js, React, and Node.js.</li>
            <li>Built responsive UI components using React and Tailwind CSS.</li>
            <li>Integrated REST APIs and handled CRUD operations.</li>
            <li>Improved frontend performance and modular code structure.</li>
            <li>Collaborated with team members using Git-based workflows.</li>
          </ul>
        </section>

        <section className="panel-padding space-y-4 py-5">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">Projects</h2>
          <div>
            <p className="font-medium">Personal Developer Portfolio (Next.js 14/16)</p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-muted-foreground">
              <li>Built using Next.js App Router and Tailwind CSS.</li>
              <li>Designed scalable project structure optimized for performance.</li>
              <li>Implemented responsive layouts and reusable UI components.</li>
            </ul>
          </div>
          <div>
            <p className="font-medium">Smart Campus Grievance Management System</p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-muted-foreground">
              <li>Built a complete React (Vite) frontend application.</li>
              <li>Implemented rule-based complaint prioritization logic in JavaScript.</li>
              <li>Designed dashboard UI for campus grievance handling and status tracking.</li>
            </ul>
          </div>
          <div>
            <p className="font-medium">Sai Shoes E-commerce Website</p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-muted-foreground">
              <li>Developed modern e-commerce frontend with React and Tailwind CSS.</li>
              <li>Implemented product listing, multi-facet filtering, and cart interactions.</li>
              <li>Followed scalable folder structure and reusable components strategy.</li>
            </ul>
          </div>
        </section>

        <section className="panel-padding space-y-2 py-5">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">Certifications &amp; Learning</h2>
          <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
            <li>Completed Web Development and DSA Courses from Apna College.</li>
            <li>Practical training in MERN Stack development.</li>
            <li>Continuous self-learning in Next.js and modern frontend architecture.</li>
          </ul>
        </section>

        <section className="panel-padding space-y-2 py-5">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">Career Objective</h2>
          <p className="text-muted-foreground">
            To secure a challenging role as a Frontend or Full Stack Developer where I can apply my MERN stack skills, contribute to scalable product development, and continuously grow as a software engineer.
          </p>
        </section>
      </div>
    </article>
  );
}
