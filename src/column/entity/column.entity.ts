import { ColumnDTO } from "../dto/column.dto";

export class Column{
    name: string;
    type: string;
    
    nullQuery: string

    constructor(name: string, type: string){
        this.name=name;
        this.type=type.toUpperCase();
    }

    getGenerateQuery():string{        
        return this.name+" "
        +this.type+" "
        +this.nullQuery+" "
        
        
    }   
    
    
    setNull(isNullable:boolean| undefined):Column{
        if(isNullable===undefined){
            this.nullQuery="";
            return this;
        }
        this.nullQuery= isNullable?  "": "NOT NULL";
        return this;
    }



}