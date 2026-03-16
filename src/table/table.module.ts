import {Module} from "@nestjs/common";
import { TableController } from "./table.controller";

import { AlterTableService } from "./service/table.alter.service";
import { TableCreateService } from "./service/table.create.service";
import { TableSelectService } from "./service/table.select.service";

@Module({
    imports:[],
    controllers:[TableController],
    providers:[AlterTableService, TableCreateService, TableSelectService]
})
export class TableModule{}