export interface Experience {
    company: string;
    title: string;
    start: string;
    end: string;
    location: string;
    summary: string;
    highlights: string[];
    stack: string[];
}

export interface Stat {
    value: string;
    label: string;
}

export interface SkillGroup {
    label: string;
    items: string[];
}
