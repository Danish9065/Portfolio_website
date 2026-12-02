import { useQuery } from "@tanstack/react-query";
import { getExperience } from "../api/portfolio";
import { ExperienceTimeline } from "../components/ExperienceTimeline";
import { RevealSection } from "../components/RevealSection";
import { SectionHeader } from "../components/SectionHeader";

export function ExperiencePage({ embedded = false }: { embedded?: boolean }) {
  const { data = [] } = useQuery({ queryKey: ["experience"], queryFn: getExperience });
  return <RevealSection className="container-shell py-14"><SectionHeader as={embedded ? "h2" : "h1"} eyebrow="Experience" title="Experience and education" body="A timeline of my work, learning, certifications, and technical growth." /><ExperienceTimeline items={data} /></RevealSection>;
}
