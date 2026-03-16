import { multiColumnBound } from "../lib";

export class PrimaryKey{
    name: string;
    columns: string[];

    columnsQuery: string;
    constructor(name: string){
        this.name=name;
    }
    getGenerateQuery(){
        if(this.columns.length===0)return "";
        return "CONSTRAINT "
        + this.name+" "
        + "PRIMARY KEY"
        + this.columnsQuery
        + ";"
    }
    setColumns(columns: string[]){
        this.columnsQuery= multiColumnBound(columns);
        return this;
    
    }

    

}