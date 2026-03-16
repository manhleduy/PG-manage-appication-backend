import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database.module';
import { TableModule } from './table/table.module';
import { PublicModule } from './public/public.module';
@Module({
  imports: [DatabaseModule, TableModule, PublicModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
