import { BadRequestException, Body, Controller, Inject, Injectable, Post, Put } from "@nestjs/common";
import Pool from "pg";
import { TableDTO } from "../dto/table.dto";
import dotenv from "dotenv"
import { ExceptionsHandler } from "@nestjs/core/exceptions/exceptions-handler";
import { Table } from "../entity/table.entity";
dotenv.config();

@Injectable()
export class TableCreateService{
    mode= process.env.MODE;
    constructor(
        @Inject("PG_POOL") private readonly pool: Pool
    ){};

    async CreateTable(table:TableDTO){
        try{
            const {name, columns, foreignKeys, primaryKey}= table;
            if(!name || !columns)throw BadRequestException;
            const newTable=new Table(name);
            
            const query= newTable
            .setColumns(columns)
            .setForeignKeys(foreignKeys)
            .setPrimaryKey(primaryKey)
            .getGenerateQuery();
            
            if(this.mode==="query_mode"){
                return query;
            }else{
                return this.pool.query(query);
            }
        }catch(e){
            return e;
        }

    }

}