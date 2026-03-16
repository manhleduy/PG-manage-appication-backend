import { ColumnDTO } from "src/column/dto/column.dto";
import { Column } from "src/column/entity/column.entity";

export class TableSelect{
    name: string;
    columnsQuery: string;
    distinctQuery: string;
    orderQuery: "ORDER BY DESC"| "ORDER BY ASC"= "ORDER BY ASC"
    limitQuery: string= "LIMIT All";
    offsetQuery: string= "OFFSET 0";
    groupQuery: string= ""
    constructor(name: string){
        this.name= name;
    }
    getSelectQuery(){
        return "SELECT "
        + this.distinctQuery
        + this.columnsQuery
        + "FROM "
        + this.name
        + this.limitQuery
        + this.offsetQuery
        + this.orderQuery
        + ";";

    }
    setOrder(order: "decrement"| "ascendent"){ 
        if(order==="decrement")this.orderQuery="ORDER BY DESC";
        return this;
    }
    setLimit(limit: number| undefined){
        if(limit===undefined)return this;
        this.limitQuery="LIMIT "+limit+"\n";
        return this
    }
    setOffSet(offset: number| undefined){

        this.offsetQuery="OFFSET "+offset+ "\n";
        return this;
    }

    setDistinct(columns: string[]| undefined){
        if(columns===undefined)return this;
        this.distinctQuery= "DISTINCT ON "
        +this.columnBound(columns)+"\n";
        return this;
    }
    setGroup(columns: string[]| undefined){
        if(columns=== undefined || columns.length===0)return this;
        this.groupQuery="GROUP BY "+this.columnBound(columns)
    }

    

    setColumns(columns: string[]| undefined):TableSelect{
        if(columns===undefined|| columns.length===0){
            this.columnsQuery="*";
            return this;
        }
        this.columnsQuery= this.columnBound(columns);
        return this;
    }
    private columnBound(columns: string[]){
        return columns.reduce((acc, curr)=>{
            if(acc.length===1)return acc+curr;
            return acc+ curr+","
        },"(")+")"
    }
}