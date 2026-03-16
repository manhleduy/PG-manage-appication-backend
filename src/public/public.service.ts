import { Injectable, Controller, Param } from "@nestjs/common";
import Pool from "pg";
import { Inject } from "@nestjs/common";
import { TableDTO } from "src/table/dto/table.dto";
import dotenv from "dotenv"
dotenv.config();

@Injectable()
export class PublicService{
    mode= process.env.MODE;
    constructor(@Inject("PG_POOL") private readonly pool: Pool){}

    async getAllTable(){
        /*const tables: Table[]=await this.pool.query(
            `SELECT table_name
            FROM information_schema.tables
            WHERE table_schema = 'public'
            `
        ).rows;
        return tables;*/
    }
    async getOneTable(name: string){
        /*const table: Table= await this.pool.query(
            `SELECT table_name
            FROM information_schema.tables
            WHERE table_schema='public'
            AND table_name=$1;
            LIMIT 1;
           `,
           [name]
        ).rows[0]
        return table;*/
    }
    
    

}