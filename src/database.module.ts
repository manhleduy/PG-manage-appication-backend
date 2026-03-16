import {Module, Global} from '@nestjs/common';
import {ConfigModule, ConfigService} from '@nestjs/config';
import {Pool } from 'pg';
import dotenv from 'dotenv';

@Global()
@Module({
    
    imports:[ConfigModule.forRoot({isGlobal: true})],
    providers:[
        {
            provide:"PG_POOL",
            inject:[ConfigService],
            useFactory: async(configService: ConfigService)=>{
                dotenv.config();

                const pool= new Pool({
                    host: configService.get<string>("DB_HOST"),
                    port: configService.get<number>("DB_PORT"),
                    user: configService.get<string>("DB_USER"),
                    password: configService.get<string>("DB_PASSWORD"),
                    database: configService.get<string>("DB_NAME")
                });
                try{
                    await pool.query("SELECT NOW()");
                    console.log("Connected to PostgreSQL");

                }catch(err){
                    console.error("Error connecting to PostgreSQL:", err);
                    throw err;
                }
                return pool;

            },
        },
    ],
    exports:["PG_POOL"]
})
export class DatabaseModule{}

