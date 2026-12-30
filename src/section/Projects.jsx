import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import MoreWorkBanner from "../components/MoreWorkBanner";
import ProjectModal from "../components/ProjectModal";

const DEFAULT_PROJECTS = [
  {
    id: "reslot",
    number: "02",
    category: "SAAS · AUTOMATION",
    year: "2025",
    subtitle: "BOOKING RECOVERY AUTOMATION",
    title: "Reslot",
    description:
      "A booking automation SaaS designed to help businesses recover cancelled appointments by automatically notifying waitlisted customers when new slots become available.",
    imageSrc: "",
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Third-party integrations",
    ],
    liveUrl: "",
    githubUrl: "",
    caseStudy: {
      overview:
        "Eliminates lost revenue from last-minute appointment cancellations by watching calendar webhooks and dispatching instant claim links to prioritized waitlists.",
      highlights: [
        "Real-time cancellation detection integrated with external scheduling calendars.",
        "Automated multi-channel notifications with expiring single-claim booking tokens.",
        "Business dashboard tracking recovered revenue, fill rates, and waitlist demand.",
      ],
    },
  },
];

export default function Projects({
  projects = DEFAULT_PROJECTS,
  githubProfileUrl = "https://github.com/edewusitaiwo",
}) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="border-t border-border/40 bg-background py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">
        {/* Section Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionHeading
              label="PROJECTS"
              index="04"
              title="Featured work, end to end"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
              className="mt-4 font-sans text-base leading-relaxed text-secondary sm:text-[17px]"
            >
              Products spanning architecture, backend services and interface
              design. Open any project for the full breakdown.
            </motion.p>
          </div>
        </div>

        {/* Alternating Project Cards */}
        <div className="mt-12 space-y-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id || project.title}
              project={project}
              index={index}
              reversed={index % 2 === 1}
              onOpenCaseStudy={setSelectedProject}
            />
          ))}
        </div>

        {/* Bottom GitHub Callout */}
        <MoreWorkBanner githubUrl={githubProfileUrl} className="mt-10" />
      </div>

      {/* Case Study Breakdown Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
