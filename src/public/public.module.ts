import { Module } from "@nestjs/common";
import { PublicController } from "./public.controller";
import { PublicService } from "./public.service";
import { TableCreateService } from "src/table/service/table.create.service";

@Module({
    imports:[],
    controllers:[PublicController],
    providers:[PublicService]
})
export class PublicModule{}