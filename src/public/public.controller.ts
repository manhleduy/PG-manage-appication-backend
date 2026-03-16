import { Controller, Param } from "@nestjs/common";
import { PublicService } from "./public.service";
import { Get, Post, Put, Delete } from "@nestjs/common";
import { Body } from "@nestjs/common";
import { TableDTO } from "src/table/dto/table.dto";
@Controller("/public")
export class PublicController{
    constructor(private readonly publicService: PublicService){}

    @Get()
    getAllTable(){
        return this.publicService.getAllTable();
    }
    @Get(":name")
    getOneTable(@Param('name') name: string){
        return this.publicService.getOneTable(name);
    }
    
    


}