import { ColumnDTO } from "src/column/dto/column.dto";
import { TableDTO } from "../dto/table.dto";
import { ForeignKeyDTO } from "src/constraint/dto/constraint.foreignkey.dto";
import { ForeignKey } from "src/constraint/entity/foreignkey.entity";
import { PrimaryKeyDTO } from "src/constraint/dto/constraint.primarykey.dto";
import { Column } from "src/column/entity/column.entity";
import { PrimaryKey } from "src/constraint/entity/primarykey.entity";

export class Table{
    name: string;
    
    columnQuery:string="";
    foreignKeyQuery: string="";
    primaryKeyQuery: string="";

    
    constructor(name: string){
        this.name=name
    }
    getTableRows(){
        return "SELECT * FROM"
    }

    getGenerateQuery(){
        return "CREATE TABLE IF NOT EXISTS "+this.name
        +"(\n"
        +this.columnQuery
        +")\n"
        +this.primaryKeyQuery
        +this.foreignKeyQuery
        +";"
    }

    getAddColumnQuery(){
        return this.name+" "
        + this.columnQuery
        +";"
    
    }

    getRenameQuery(){
        return "RENAME TO "+this.name+";";
    }
    
    setColumns(columns: ColumnDTO[]): Table{
        this.columnQuery= columns.reduce((acc, curr)=>{
            const newColumn= new Column(curr.name);
            newColumn
            .setType(curr.type)
            .setDefaultVal(curr.defaultVal)
            .setNull(curr.isNullable);
            return acc + newColumn.getGenerateQuery()+",\n" 
        }, "")
        return this;
    }
    setForeignKeys(foreignKeys: ForeignKeyDTO[]=[]): Table{
        if(foreignKeys.length===0)return this;
        console.log(foreignKeys);
        this.foreignKeyQuery=foreignKeys.reduce((acc,curr)=>{
            const newForeignKey= new ForeignKey(curr.name);
            newForeignKey.setColumns(curr.columns);
            newForeignKey.setReferredTable(curr.referredTable);
            newForeignKey.setReferredColumns(curr.referredColumns);
            return acc+newForeignKey.getGenerateQuery()+"\n";
        }, "")
        
        return this;
    
    }
    setPrimaryKey(primaryKey: PrimaryKeyDTO|undefined):Table{
        if(primaryKey===undefined)return this;
        const {name, columns}= primaryKey;
        const newPrimaryKey= new PrimaryKey(name);
        newPrimaryKey.setColumns(columns);
        
        this.primaryKeyQuery= newPrimaryKey.getGenerateQuery();
        return this;
    
    }
    setName(newName: string){
        this.name=newName;
        return this;
    }

}