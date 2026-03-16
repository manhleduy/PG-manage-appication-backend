export interface ForeignKeyDTO{
    columns: string[];
    referredTable: string;
    referredColumns: string[];
    name: string;
}