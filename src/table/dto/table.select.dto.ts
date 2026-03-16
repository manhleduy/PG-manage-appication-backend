export class TableSelectDTO{
    name: string;
    columns?: string[];
    distinct?: string[];
    offset?: number;
    limit?: number;
    order?: "decrement"| "ascendent";

}