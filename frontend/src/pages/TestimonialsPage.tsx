import { useQuery } from "@tanstack/react-query";
import { getTestimonials } from "../api/portfolio";
import { RevealSection } from "../components/RevealSection";
import { SectionHeader } from "../components/SectionHeader";
import { TestimonialCard } from "../components/TestimonialCard";

export function TestimonialsPage({ embedded = false }: { embedded?: boolean }) {
  const { data = [] } = useQuery({ queryKey: ["testimonials"], queryFn: getTestimonials });
  return <RevealSection className="container-shell py-14"><SectionHeader as={embedded ? "h2" : "h1"} eyebrow="Testimonials" title="What people say" body="Feedback from clients, collaborators, and people I have worked with." /><div className="grid gap-5 md:grid-cols-2">{data.map((testimonial) => <TestimonialCard key={testimonial.id} testimonial={testimonial} />)}</div></RevealSection>;
}
