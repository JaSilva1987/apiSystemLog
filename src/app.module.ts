import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AppController } from "./app.controller";
import { ApiModule } from "./api/api.module";
import { WinstonModule } from "nest-winston";
import { HealthController } from "./health/health.controller";
import { TerminusModule } from "@nestjs/terminus";
import { DatabaseModule } from "./database/database.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),
    WinstonModule.forRoot({}),
    TerminusModule,
    DatabaseModule,
    ApiModule,
  ],
  controllers: [AppController, HealthController],
  providers: [],
})
export class AppModule {}
//poclog
//Vivo@2025

// mongodb+srv://poclog:Vivo@2025@pocloc.xazmqgp.mongodb.net/?retryWrites=true&w=majority&appName=PocLoc
