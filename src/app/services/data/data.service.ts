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
        { value: "300+", label: "Responsive Angular sites & apps delivered" },
        { value: "2x", label: "Faster project delivery via consolidated user flows" },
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
                "Lead front-end delivery from a core Angular product to high-traffic national campaigns and product rebate sites.",
            stack: ["Angular", "TypeScript", "NgRx", "RxJS", "SCSS", "Material UI", "Python", "Git & Github", "WordPress", "Atlassian", "Figma", "Responsive & Accessibility"],
        },
        {
            company: "Clough, Harbour & Associates",
            title: "Assistant Systems Analyst",
            start: "2019",
            end: "2021",
            location: "Rocky Hill, CT",
            summary: "Built internal tooling for engineering and compliance workflows at a full-service engineering and design consulting firm.",
            stack: ["JavaScript", "HTML", "CSS", "VBA"],
        },
        {
            company: "Connecticut Online Computer Center",
            title: "Senior Customer Support Coordinator",
            start: "2016",
            end: "2019",
            location: "Southington, CT",
            summary: "Progressed through three roles supporting, testing, and updating online banking products for a financial technology provider.",
            stack: ["JavaScript", "HTML", "CSS", "Bootstrap", "SQL"],
        },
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
