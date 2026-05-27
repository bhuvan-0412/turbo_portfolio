import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/turbo/Navbar";
import { Background } from "@/components/turbo/Background";
import { Hero } from "@/components/turbo/Hero";
import { TeamIdentity } from "@/components/turbo/TeamIdentity";
import { MeetTheTeam } from "@/components/turbo/MeetTheTeam";
import { Learning } from "@/components/turbo/Learning";
import { WorkingStyle } from "@/components/turbo/WorkingStyle";
import { SkillsMap } from "@/components/turbo/SkillsMap";
import { OpenSource } from "@/components/turbo/OpenSource";
import { Footer } from "@/components/turbo/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen">
      <Background />
      <Navbar />
      <main>
        <Hero />
        <TeamIdentity />
        <MeetTheTeam />
        <Learning />
        <WorkingStyle />
        <SkillsMap />
        <OpenSource />
        <Footer />
      </main>
    </div>
  );
}
