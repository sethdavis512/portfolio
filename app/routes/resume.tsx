import { CONTACT_EMAIL } from '~/constants';
import { resume } from '~/content/data/resume';
import { generateRouteMeta } from '~/utils/seo';
import { PageHeader } from '~/components/PageHeader';
import { JobItem } from '~/components/JobItem';
import { JobItemList } from '~/components/JobItemList';
import { Linky } from '~/components/Linky';
import type { Route } from './+types/resume';
const RESUME_URL =
    'https://www.dropbox.com/scl/fi/sl3nav1owzvfhqvphwflh/seth-davis-resume.pdf?rlkey=1gdz3ln2tcdrufv6gyi0zcppl&st=mluwhad0&dl=0';

export function meta() {
    return generateRouteMeta({
        pageTitle: 'Resume',
        descriptionContent: `View Seth Davis' resume. ${resume.summary}`,
        ogUrl: 'https://sethdavis.tech/resume'
    });
}

export function loader() {
    return { resume };
}

function splitRole(role: string) {
    const at = role.lastIndexOf(', ');
    if (at === -1) return { title: role, company: '' };
    return { title: role.slice(0, at), company: role.slice(at + 2) };
}

export default function ResumeRoute({ loaderData }: Route.ComponentProps) {
    const { resume } = loaderData;

    return (
        <>
            <PageHeader title="Resume" lead={resume.summary}>
                <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-lg">
                    <Linky
                        href={RESUME_URL}
                        data-ph-capture-attribute-link_kind="resume_download"
                    >
                        Download the PDF
                    </Linky>
                    <Linky
                        href={`mailto:${CONTACT_EMAIL}`}
                        data-ph-capture-attribute-link_kind="email"
                    >
                        {CONTACT_EMAIL}
                    </Linky>
                </p>
            </PageHeader>
            <section className="grid gap-8 pb-20 sm:pb-28 lg:grid-cols-[5fr_7fr] lg:gap-16">
                <h2 className="display-lg text-zinc-50">Skills</h2>
                <dl className="space-y-6 text-lg leading-snug">
                    {resume.skills.map(function (skill) {
                        return (
                            <div key={skill.group}>
                                <dt className="font-semibold text-zinc-50">{skill.group}</dt>
                                <dd className="mt-1 text-zinc-300">{skill.items.join(', ')}</dd>
                            </div>
                        );
                    })}
                </dl>
            </section>
            <section className="pb-10">
                <h2 className="display-lg mb-12 text-zinc-50">Experience</h2>
                {resume.experience.map(function (job) {
                    return job.roles.map(function (role) {
                        const pastRoles = role.title.split(' · ');
                        const isGroup = pastRoles.length > 1;

                        return (
                            <JobItem
                                key={`${job.company}-${role.title}`}
                                company={isGroup ? undefined : job.company}
                                dates={role.dates}
                                location={job.location}
                                title={isGroup ? job.company : role.title}
                            >
                                {isGroup && (
                                    <ul className="mb-4 space-y-1 text-zinc-700 dark:text-zinc-300">
                                        {pastRoles.map(function (pastRole) {
                                            const { title, company } =
                                                splitRole(pastRole);
                                            return (
                                                <li key={pastRole}>
                                                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                                                        {title}
                                                    </span>
                                                    {company && `, ${company}`}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                )}
                                <JobItemList>
                                    {role.bullets.map(function (bullet) {
                                        return <li key={bullet}>{bullet}</li>;
                                    })}
                                </JobItemList>
                            </JobItem>
                        );
                    });
                })}
                <JobItem title="Selected projects">
                    <JobItemList>
                        {resume.projects.map(function (project) {
                            return (
                                <li key={project.name}>
                                    {project.href ? (
                                        <Linky href={project.href}>
                                            {project.name}
                                        </Linky>
                                    ) : (
                                        project.name
                                    )}
                                    : {project.summary}
                                </li>
                            );
                        })}
                    </JobItemList>
                </JobItem>
                <JobItem title="Community & Ongoing Learning">
                    <JobItemList>
                        <li>
                            Active contributor to{' '}
                            <Linky href="https://www.meetup.com/remix-austin/">
                                Remix Austin Meetup
                            </Linky>
                            , engaging in discussions on modern React
                            architecture and routing patterns
                        </li>
                        <li>
                            Creator of{' '}
                            <Linky href="https://ai-maniacs.com">
                                AI Maniacs
                            </Linky>
                            , a free AI education platform covering fundamentals
                            through agent workflows, maintained as models and
                            tooling change
                        </li>
                    </JobItemList>
                </JobItem>
                <JobItem title="Education">
                    <JobItemList>
                        {resume.education.map(function (item) {
                            return (
                                <li key={item.school}>
                                    {`${item.school}, ${item.detail} (${item.dates})`}
                                </li>
                            );
                        })}
                    </JobItemList>
                </JobItem>
            </section>
            <p className="pb-24 text-xl sm:pb-32">
                Interested in learning more about me?{' '}
                <Linky to="/about">See my about page</Linky>
            </p>
        </>
    );
}
