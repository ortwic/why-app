import { PageContent } from "./page.model";
import { Unit } from "./unit.model";

export interface Guide {
    id: string;
    order: number;
    title: string;
    caption: string;
    content: PageContent[];
    description: string;
    units: Promise<Unit[]>;
}