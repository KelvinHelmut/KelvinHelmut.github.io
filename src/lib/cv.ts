import template from '../../cv/template.tex?raw';
import { getSortedCollection, useTranslations } from '../i18n/utils';
import { ui } from '../i18n/ui';
import profile from '../data/profile.json';
import skills from '../data/skills.json';

type Locale = 'es' | 'en';

const labels = {
    es: {
        footerOf: 'de',
        experience: 'Experiencia',
        education: 'Educación',
        courses: 'Cursos',
        skills: 'Tecnologías',
        certificate: 'Certificado',
    },
    en: {
        footerOf: 'of',
        experience: 'Experience',
        education: 'Education',
        courses: 'Courses',
        skills: 'Skills',
        certificate: 'Certificate',
    },
} as const;

function escapeTex(text: string): string {
    return text.replace(/[\\&%$#_{}~^]/g, (char) => {
        switch (char) {
            case '\\':
                return '\\textbackslash{}';
            case '&':
                return '\\&';
            case '%':
                return '\\%';
            case '$':
                return '\\$';
            case '#':
                return '\\#';
            case '_':
                return '\\_';
            case '{':
                return '\\{';
            case '}':
                return '\\}';
            case '~':
                return '\\textasciitilde{}';
            case '^':
                return '\\textasciicircum{}';
            default:
                return char;
        }
    });
}

function escapeUrl(url: string): string {
    return url.replace(/([%#])/g, '\\$1');
}

function stripProtocol(url: string): string {
    return url.replace(/^https?:\/\//, '');
}

function getHandle(url: string): string {
    return url.replace(/\/+$/, '').split('/').pop() ?? url;
}

function renderHighlights(items: string[]): string {
    if (items.length === 0) return '';
    const lines = items.map((item) => `                \\item ${item}`).join('\n');
    return `
        \\vspace{0.10 cm}
        \\begin{onecolentry}
            \\begin{highlights}
${lines}
            \\end{highlights}
        \\end{onecolentry}`;
}

export async function generateCvTex(locale: Locale): Promise<string> {
    const t = useTranslations(locale);
    const l = labels[locale];
    const experience = await getSortedCollection('experience', locale);
    const education = await getSortedCollection('education', locale);
    const courses = await getSortedCollection('courses', locale);

    const phoneHref = profile.phone.trim().replace(/\s+/g, '-');
    const websiteDisplay = stripProtocol(profile.website).replace(/\/+$/, '');
    const linkedinHandle = getHandle(profile.linkedin);
    const githubHandle = getHandle(profile.github);

    const header = [
        `        \\textbf{\\fontsize{24 pt}{24 pt}\\selectfont ${escapeTex(profile.name)}}`,
        `        \\\\`,
        `        \\fontsize{12 pt}{12 pt}\\selectfont ${escapeTex(ui.en['hero.title'])}`,
        ``,
        `        \\vspace{0.3 cm}`,
        ``,
        `        \\normalsize`,
        `        \\mbox{{\\color{black}\\footnotesize\\faMapMarker*}\\hspace*{0.13cm}${escapeTex(profile.location)}}%`,
        `        \\kern 0.25 cm%`,
        `        \\AND%`,
        `        \\kern 0.25 cm%`,
        `        \\mbox{\\hrefWithoutArrow{mailto:${escapeUrl(profile.email)}}{\\color{black}{\\footnotesize\\faEnvelope[regular]}\\hspace*{0.13cm}${escapeTex(profile.email)}}}%`,
        `        \\kern 0.25 cm%`,
        `        \\AND%`,
        `        \\kern 0.25 cm%`,
        `        \\mbox{\\hrefWithoutArrow{tel:${escapeUrl(phoneHref)}}{\\color{black}{\\footnotesize\\faPhone*}\\hspace*{0.13cm}${escapeTex(profile.phone)}}}%`,
        `        \\kern 0.25 cm%`,
        `        \\AND%`,
        `        \\kern 0.25 cm%`,
        `        \\mbox{\\hrefWithoutArrow{${escapeUrl(profile.website)}}{\\color{black}{\\footnotesize\\faLink}\\hspace*{0.13cm}${escapeTex(websiteDisplay)}}}%`,
        `        \\kern 0.25 cm%`,
        `        \\AND%`,
        `        \\kern 0.25 cm%`,
        `        \\mbox{\\hrefWithoutArrow{${escapeUrl(profile.linkedin)}}{\\color{black}{\\footnotesize\\faLinkedinIn}\\hspace*{0.13cm}${escapeTex(linkedinHandle)}}}%`,
        `        \\kern 0.25 cm%`,
        `        \\AND%`,
        `        \\kern 0.25 cm%`,
        `        \\mbox{\\hrefWithoutArrow{${escapeUrl(profile.github)}}{\\color{black}{\\footnotesize\\faGithub}\\hspace*{0.13cm}${escapeTex(githubHandle)}}}%`,
    ].join('\n');

    const summary = `            ${escapeTex(t('hero.subtitle'))}`;

    const experienceBlock = experience
        .map((entry) => {
            const { role, company, period, location, highlights = [], technologies = [] } = entry.data;
            const rightCol = location
                ? `        \\textit{${escapeTex(location)}}    \n            \n        \\textit{${escapeTex(period)}}`
                : `            \n            \n        \\textit{${escapeTex(period)}}`;

            const items = highlights.map((h) => escapeTex(h));
            if (technologies.length > 0) {
                items.push(`\\texttt{${technologies.map((tech) => escapeTex(tech)).join(' / ')}}`);
            }

            return [
                `        \\begin{twocolentry}{`,
                rightCol + `}`,
                `            \\textbf{${escapeTex(role)}}`,
                `            `,
                `            \\textit{${escapeTex(company)}}`,
                `        \\end{twocolentry}${renderHighlights(items)}`,
            ].join('\n');
        })
        .join('\n\n\n        \\vspace{0.2 cm}\n\n');

    const educationBlock = education
        .map((entry) => {
            const { institution, degree, period, highlights = [] } = entry.data;
            const items = highlights.map((h) => {
                const match = h.match(/^([^:]+):(.*)$/);
                if (match) {
                    return `\\textbf{${escapeTex(match[1])}:}${escapeTex(match[2])}`;
                }
                return escapeTex(h);
            });

            return [
                `        \\begin{twocolentry}{`,
                `            `,
                `            `,
                `        \\textit{${escapeTex(period)}}}`,
                `            \\textbf{${escapeTex(institution)}}`,
                ``,
                `            \\textit{${escapeTex(degree)}}`,
                `        \\end{twocolentry}${renderHighlights(items)}`,
            ].join('\n');
        })
        .join('\n\n\n        \\vspace{0.2 cm}\n\n');

    const coursesBlock = courses
        .map((entry) => {
            const { title, platform, date, link, credentialId } = entry.data;
            const items: string[] = [];
            if (link) {
                items.push(`${l.certificate}: \\href{${escapeUrl(link)}}{${escapeTex(stripProtocol(link))}}`);
            }
            if (credentialId) {
                items.push(`ID: ${escapeTex(credentialId)}`);
            }

            return [
                `        \\begin{twocolentry}{`,
                `            `,
                `            `,
                `        \\textit{${escapeTex(date)}}}`,
                `            \\textbf{${escapeTex(title)}}`,
                ``,
                `            \\textit{${escapeTex(platform)}}`,
                `        \\end{twocolentry}${renderHighlights(items)}`,
            ].join('\n');
        })
        .join('\n\n\n        \\vspace{0.2 cm}\n\n');

    const skillsBlock = skills
        .map(
            (group) =>
                `        \\begin{onecolentry}\n            \\textbf{${escapeTex(group.label[locale])}:} ${group.items.map((item) => escapeTex(item)).join(', ')}\n        \\end{onecolentry}`
        )
        .join('\n\n        \\vspace{0.2 cm}\n\n');

    return template
        .replace('%%FOOTER_OF%%', () => l.footerOf)
        .replace('%%HEADER%%', () => header)
        .replace('%%SUMMARY%%', () => summary)
        .replace('%%SEC_EXPERIENCE%%', () => l.experience)
        .replace('%%EXPERIENCE%%', () => experienceBlock)
        .replace('%%SEC_EDUCATION%%', () => l.education)
        .replace('%%EDUCATION%%', () => educationBlock)
        .replace('%%SEC_COURSES%%', () => l.courses)
        .replace('%%COURSES%%', () => coursesBlock)
        .replace('%%SEC_SKILLS%%', () => l.skills)
        .replace('%%SKILLS%%', () => skillsBlock);
}
