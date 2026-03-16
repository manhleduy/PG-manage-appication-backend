import { ColumnDTO } from "../dto/column.dto";

export class Column{
    name: string;
    type: string;
    
    nullQuery: string;
    typeQuery: string;
    defaultValQuery: any;
    constructor(name: string){
        this.name=name;
    
    }

    getGenerateQuery():string{        
        return this.name+" "
        +this.typeQuery+" "
        +this.nullQuery+" "
    }
    setType(type: string){
        this.typeQuery=type.toUpperCase();
        return this;
    }   
    
    setDefaultVal(defaultVal: any){
        if(!defaultVal||defaultVal===undefined)return this;
        this.defaultValQuery= "DEFAULT "+defaultVal;
        return this;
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