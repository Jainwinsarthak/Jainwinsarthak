import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import SnakeLab from "@/components/SnakeLab";
import ReadmeStudio from "@/components/ReadmeStudio";
import AchievementsContact from "@/components/AchievementsContact";
import { loadRepositoryReadme, loadSnakeWorkflow } from "@/lib/readme-loader";

export default async function HomePage() {
  const [readmeMarkdown, snakeWorkflow] = await Promise.all([
    loadRepositoryReadme(),
    loadSnakeWorkflow(),
  ]);

  return (
    <div className="min-h-screen bg-[#08090C] text-[#F3F4F6]">
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsExplorer />
        <SnakeLab workflowYaml={snakeWorkflow} />
        <ReadmeStudio initialMarkdown={readmeMarkdown} />
        <AchievementsContact />
      </main>
    </div>
  );
}
