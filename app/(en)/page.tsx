import { Site } from '@/components/Site';
import { buildJsonLd, buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata('en');

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd('en')) }} />
      <Site lang="en" />
    </>
  );
}
