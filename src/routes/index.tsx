import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import {
  ContactSection,
  ExperienceSection,
  HeroSection,
  Marquee,
  Navigation,
  PageChrome,
  SkillsSection,
  WorkSection,
  WritingSection,
} from "../components/home";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-paper">
        <PageChrome />
        <Navigation />
        <HeroSection />
        <Marquee />
        <WorkSection />
        <ExperienceSection />
        <SkillsSection />
        <WritingSection />
        <ContactSection />
      </div>
    </MotionConfig>
  );
}
