import { StartContent } from "./page.model";

export interface GuideConfig {
    freeUnitCount: number;
    freePageCount: number;
    redirectPageId: string;
}

export interface Guide {
    id: string;
    lang: string;
    order: number;
    title: string;
    domain: string;
    caption: string;
    content: StartContent[];
    description: string;
    config?: GuideConfig;
}