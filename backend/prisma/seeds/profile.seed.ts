import { PrismaClient } from '@prisma/client';
import profileData from '../../../content/profile/profile.json';
import summaryData from '../../../content/profile/summary.json';
import experienceData from '../../../content/profile/experience.json';
import skillsData from '../../../content/profile/skills.json';
import projectsData from '../../../content/profile/projects.json';
import educationData from '../../../content/profile/education.json';
import contactData from '../../../content/profile/contact.json';
import socialsData from '../../../content/profile/socials.json';

/**
 * Future-ready database seeder populating database tables from content/profile JSON schemas.
 * Do NOT execute directly unless running database migrations/seeding.
 */
export async function seedProfileData(prisma: PrismaClient) {
  console.log('[Seed] Importing structured profile data from content layer...');

  // 1. Seed Profile metadata into User / Admin Account
  const adminUser = await prisma.user.upsert({
    where: { email: profileData.email },
    update: {
      firstName: 'Shrinath',
      lastName: 'Bhosale',
    },
    create: {
      email: profileData.email,
      passwordHash: '$2b$12$eImiTXuWVxfM37uY4JANjO3f6n4MhO2N.5j9CqjS1uGk1x/d.Nq7i', // Placeholder hash
      firstName: 'Shrinath',
      lastName: 'Bhosale',
      isActive: true,
      emailVerified: true,
    },
  });

  console.log(`[Seed] Profile user synced: ${adminUser.email}`);

  // 2. Seed Projects & Technology Tags
  for (const proj of projectsData) {
    const project = await prisma.project.upsert({
      where: { slug: proj.slug },
      update: {
        title: proj.title,
        summary: proj.summary,
        description: proj.description,
        isFeatured: proj.isFeatured,
        githubUrl: proj.githubUrl,
        liveUrl: proj.liveUrl || null,
      },
      create: {
        title: proj.title,
        slug: proj.slug,
        summary: proj.summary,
        description: proj.description,
        isFeatured: proj.isFeatured,
        githubUrl: proj.githubUrl,
        liveUrl: proj.liveUrl || null,
      },
    });

    console.log(`[Seed] Synced project: ${project.title}`);
  }

  console.log('[Seed] Structured content layer seeding completed.');
}

export {
  profileData,
  summaryData,
  experienceData,
  skillsData,
  projectsData,
  educationData,
  contactData,
  socialsData,
};
