import { Inject, Injectable } from "@nestjs/common";
import Pool from "pg";
import { ColumnDTO } from "src/column/dto/column.dto";
import { Table } from "../entity/table.entity";
@Injectable()
export class AlterTableService{
    mode= process.env.MODE;
    alterCommand="ALTER TABLE IF EXISTS ";
    constructor(@Inject("PG_POOL") private readonly pool: Pool){}

    async AddColumnIntoTable(column: ColumnDTO, tableName: string){
        try{
            //table configure
            const chosenTable= new Table(tableName).setColumns([column]);
            const action= chosenTable.getAddColumnQuery();
            const queryCommand=this.AlterFormat(tableName, action);

            if(this.mode==="query_mode"){
                return queryCommand;
            }else{
                return this.pool.query(queryCommand);
            }
        }catch(e){
            return e;
        }
    
    }
    
    async RenameTable(tableName: string, newName: string){
        try{
            const chosenTable= new Table(tableName).setName(newName);
            const action= chosenTable.getRenameQuery();
            const queryCommand= this.AlterFormat(tableName, action);
        
            if(this.mode==="query_mode"){
                return queryCommand;
            }else{
                return this.pool.query(queryCommand);
            }
        }catch(e){  
            return e;
        }
    }
    
    private AlterFormat(tableName: string, action: string): string{
        return "ALTER TABLE IF EXISTS "+ tableName+"\n"+ action;
        
    }

}