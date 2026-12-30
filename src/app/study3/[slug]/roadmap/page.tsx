import { redirect } from 'next/navigation';

export default function Study3RoadmapRedirect({ params }: { params: { slug: string } }) {
  redirect(params.slug === 'pieces' || params.slug === 'roadmaps' ? '/study3/pieces' : `/study3/${params.slug}/keywords`);
}
