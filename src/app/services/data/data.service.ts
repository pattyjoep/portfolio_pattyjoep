import { Injectable } from "@angular/core";
import { Project } from "../../../models/project.model";
import { IndividualComponent } from "../../../models/individual-component.model";
import { Experience, SkillGroup, Stat } from "../../../models/experience.model";

@Injectable({
    providedIn: "root",
})
export class DataService {
    // my data
    name = "Patrick Petro";
    role = "Front-End Developer";
    location = "Connecticut, USA";
    email = "patrick_petro@icloud.com";
    url_github = "https://github.com/pattyjoep";
    url_linkedin = "https://www.linkedin.com/in/patrickjpetro";
    url_resume = "assets/documents/Patrick_Petro_Resume.pdf";

    // headline metrics
    stats: Stat[] = [
        { value: "5+", label: "Years shipping production front-ends" },
        { value: "200+", label: "Responsive Angular sites & apps delivered" },
        { value: "50%", label: "Faster project delivery via consolidated user flows" },
        { value: "12k+", label: "Malicious requests blocked every month" },
    ];

    // employment history
    experience: Experience[] = [
        {
            company: "Avid Marketing Group",
            title: "Front-End Developer",
            start: "2021",
            end: "Present",
            location: "Rocky Hill, CT",
            summary:
                "Lead front-end delivery for a shopper marketing agency, from the core Angular product to high-traffic national campaigns like Aviation Gin's Super Bowl LVII sweepstakes (99% user retention).",
            highlights: [
                "Cut project development time by 50% by consolidating client user flows into shared, reusable patterns.",
                "Migrated media upload state from component-level to NgRx Store, enabling real-time sync and more consistent UX.",
                "Built Angular components and services for password validation, profile change detection and list filtering with RxJS.",
                "Designed a Python bot-defense tool that blocks 12,000+ malicious requests per month.",
                "Ship and maintain 200+ responsive sites and apps to WCAG AA. Named Employee of the Year, 2021.",
            ],
            stack: ["Angular", "TypeScript", "NgRx", "RxJS", "SCSS", "Python"],
        },
        {
            company: "Clough, Harbour & Associates",
            title: "Assistant Systems Analyst",
            start: "2019",
            end: "2021",
            location: "Rocky Hill, CT",
            summary: "Built internal tooling for engineering and compliance workflows at a full-service engineering and design consultancy.",
            highlights: [
                "Automated data processing with custom VBA tooling, reducing manual work by 30%.",
                "Analyzed 1,000+ utility pole structures with purpose-built software, ensuring data integrity and regulatory compliance.",
                "Reviewed technical specifications for 30+ multi-million dollar projects.",
            ],
            stack: ["VBA", "SQL", "Data tooling"],
        },
        {
            company: "Connecticut Online Computer Center",
            title: "Senior Customer Support Coordinator",
            start: "2016",
            end: "2019",
            location: "Southington, CT",
            summary: "Progressed through three roles supporting online banking products for a financial technology provider.",
            highlights: [
                "Built internal web tools in HTML, CSS and JavaScript that cut ticket resolution time by 20%.",
                "Ran QA and regression testing on product releases, partnering with developers on fixes before production.",
                "Held a 90% satisfaction rate across 60+ technical issues per week.",
            ],
            stack: ["JavaScript", "HTML", "CSS", "QA"],
        },
    ];

    // toolkit
    skills: SkillGroup[] = [
        { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL"] },
        { label: "Frameworks", items: ["Angular", "React", "NgRx", "RxJS"] },
        { label: "Styling", items: ["CSS / SCSS", "Material UI", "Bootstrap", "Responsive & a11y"] },
        { label: "Tooling", items: ["Git & GitHub", "Atlassian", "Figma", "WordPress"] },
    ];

    // project data
    projects: Project[] = [
        {
            id: 1,
            title: "Task Manager",
            thumbnail: "taskManager",
            description:
                "A kanban-style planner with drag-and-drop columns. Tasks persist locally in the browser, so history survives reloads until you choose to clear it.",
            stack: ["JavaScript", "Drag & Drop", "localStorage"],
            url_repo: "https://github.com/pattyjoep/DayPlanner",
            url_production: "https://pattyjoep.github.io/DayPlanner",
        },
        {
            id: 2,
            title: "Password Generator",
            thumbnail: "passwordGenerator",
            description: "Generates strong, random passwords from a configurable character set, with one-click copy to clipboard.",
            stack: ["JavaScript", "Clipboard API"],
            url_repo: "https://github.com/pattyjoep/PasswordGenerator",
            url_production: "https://pattyjoep.github.io/PasswordGenerator",
        },
        {
            id: 3,
            title: "Resource Tracker",
            thumbnail: "diplomacy",
            description:
                "A companion app for the board game Diplomacy that tracks and trades resources during play. State is saved automatically until the game is reset. In active development.",
            stack: ["JavaScript", "localStorage"],
            url_repo: "https://github.com/pattyjoep/Diplomacy",
            url_production: "https://pattyjoep.github.io/Diplomacy",
        },
        {
            id: 4,
            title: "Weather Dashboard",
            thumbnail: "weatherDashboard",
            description: "Real-time conditions for any city, backed by a public weather API. Recent searches are cached for quick repeat lookups.",
            stack: ["JavaScript", "REST API", "localStorage"],
            url_repo: "https://github.com/pattyjoep/WeatherDash",
            url_production: "https://pattyjoep.github.io/WeatherDash",
        },
    ];

    // individual component data
    individualComponents: IndividualComponent[] = [
        {
            title: "Toggle Switch",
            selector: "toggleSwitch",
            description: "Stateful switch with an optional roll transition.",
        },
        {
            title: "Radial Menu",
            selector: "navMenu",
            description: "Staggered, choreographed reveal of menu actions.",
        },
        {
            title: "Range Slider",
            selector: "rangeSlider",
            description: "Custom-styled native input with a live fill track.",
        },
        {
            title: "Loading Indicator",
            selector: "loadIndicator",
            description: "Pure-CSS keyframe loader, no JavaScript.",
        },
    ];

    constructor() {}
}
