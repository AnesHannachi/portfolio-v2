import AllProjects from '@/components/AllProjects';

export const metadata = {
  title: 'Tous les projets | Anes Hannachi',
};

export default async function ProjectsPage({ searchParams }) {
  const { q } = await searchParams;

  return <AllProjects initialQuery={typeof q === 'string' ? q : ''} />;
}
