import { ForeignKeyDTO } from "src/constraint/dto/constraint.foreignkey.dto";
import { ColumnDTO } from "../../column/dto/column.dto";
import { PrimaryKeyDTO } from "src/constraint/dto/constraint.primarykey.dto";

export class TableDTO{
    name: string;
    columns?: ColumnDTO[];
    primaryKey?: PrimaryKeyDTO;
    foreignKeys?: ForeignKeyDTO[];
}