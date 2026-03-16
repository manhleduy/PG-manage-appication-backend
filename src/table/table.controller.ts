import { Body, Controller, Delete, Inject, Injectable, Post, Put } from "@nestjs/common";
import { ColumnDTO } from "src/column/dto/column.dto";
import { TableCreateService } from "./service/table.create.service";
import { AlterTableService } from "./service/table.alter.service";
import { TableDTO } from "./dto/table.dto";
@Injectable()
@Controller("/table")
export class TableController{
    constructor(
        private readonly alterTableService: AlterTableService,
        private readonly tableCreateService: TableCreateService

    ){};
    @Post("/")
    async CreateTable(@Body() tableDTO:TableDTO){ 
        
        return await this.tableCreateService.CreateTable(tableDTO);
       
    }
    
    @Put("/")
    async AddColumIntoTable(@Body() body: {columnDTO: ColumnDTO, tableName: string}){
        return await this.alterTableService
        .AddColumnIntoTable(body.columnDTO, body.tableName);

    }
    
    @Put("/rename")
    async RenameTable(@Body() body: {tableName: string, newName: string}){
        const {tableName, newName}= body;
        return await this.alterTableService
        .RenameTable(tableName, newName);
    }

    
    
    

}