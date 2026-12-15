import { Container } from "@/components/Container";
import { OrgName } from "@/components/OrgName";

// TODO(content): home page sections (see docs/BRIEF.md › Pages).
export default function Home() {
  return (
    <Container className="py-16 lg:py-24">
      <h1 className="text-h1">
        <OrgName />
      </h1>
    </Container>
  );
}
