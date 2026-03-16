import { Body, Inject, Injectable } from "@nestjs/common";
import { table } from "console";
import dotenv from "dotenv"
import Pool from "pg";
import { TableSelectDTO } from "../dto/table.select.dto";
import { TableSelect } from "../entity/table.select";
dotenv.config()

@Injectable()
export class TableSelectService{
    mode= process.env.MODE;
    constructor(@Inject("PG_POOL") private readonly pool: Pool){}

    
    async GetLateral(@Body() tableSelectDTO: TableSelectDTO){
        const {name,
            columns,
            distinct,
            limit=0, 
            offset=1, 
            order="decrement"
        }= tableSelectDTO;
        const query=new TableSelect(name);

        query.setColumns(columns)
        .setDistinct(distinct)
        .setLimit(limit)
        .setOffSet(offset)
        .setOrder(order);
        if(this.mode==="query_mode"){
            return query.getSelectQuery();
        }else{
            return this.pool.query(query.getSelectQuery());
        }
    }
    
    
    
    
}