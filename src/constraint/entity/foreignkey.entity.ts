import { ForeignKeyDTO } from "../dto/constraint.foreignkey.dto";
import { multiColumnBound } from "../lib";
export class ForeignKey{
    name: string;

    columnsQuery: string;
    referredColumnsQuery: string;
    referredTableQuery: string;
    constructor(name: string){
        this.name=name;
    }
    getGenerateQuery(){
        
        return "CONSTRAINT "
        + this.name+" "
        + "FOREIGN KEY"
        + this.columnsQuery
        + "REFERENCES "
        + this.referredTableQuery
        + this.referredColumnsQuery
        + ";"
    
    }
    setColumns(columns:string[]){
        this.columnsQuery= multiColumnBound(columns);
        return this;
    }
    setReferredTable(referredTable: string){
        this.referredTableQuery= referredTable;
        return this;
    }
    setReferredColumns(referredColumns: string[]){
        this.referredColumnsQuery= multiColumnBound(referredColumns);
        return this;
    }


}