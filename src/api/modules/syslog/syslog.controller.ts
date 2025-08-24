import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
} from "@nestjs/common";
import { SysLogService } from "./syslog.service";
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { HttpExceptionDto } from "src/api/filters/http-exception.dto";
import { SysLogDTO } from "./dto/syslog.dto";
import { SysLog } from "src/database/entities/syslog.entity";

@ApiTags("SYSLOG - POC de Armazenamento de LOG")
@Controller("log")
export class SysLogController {
  constructor(private readonly sysLogService: SysLogService) {}

  @Get()
  @ApiOperation({ summary: "Retorna todos os Logs armazenados" })
  @ApiResponse({ status: 200, isArray: true })
  @ApiResponse({ status: 400, type: HttpExceptionDto })
  @ApiResponse({ status: 401, type: HttpExceptionDto })
  async findAll(): Promise<SysLog[]> {
    return this.sysLogService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Retorna Log por ID" })
  @ApiResponse({ status: 200, isArray: true })
  @ApiResponse({ status: 400, type: HttpExceptionDto })
  @ApiResponse({ status: 401, type: HttpExceptionDto })
  findById(@Param("id") idLog: string): Promise<SysLog | null> {
    return this.sysLogService.findById(idLog);
  }

  @Put(":id")
  @ApiOperation({ summary: "Atualiza dados por ID" })
  @ApiBody({
    description: "Campos que deseja atualizar no log",
    type: SysLogDTO,
  })
  @ApiResponse({ status: 200, isArray: true, type: SysLogDTO })
  @ApiResponse({ status: 400, type: HttpExceptionDto })
  @ApiResponse({ status: 401, type: HttpExceptionDto })
  async updateById(
    @Param("id") id: string,
    @Body() update: Partial<SysLogDTO>
  ) {
    return this.sysLogService.updateById(id, update);
  }

  @Post()
  @ApiOperation({ summary: "Inseri registros de LOG" })
  @ApiResponse({ status: 200, isArray: true, type: SysLogDTO })
  @ApiResponse({ status: 400, type: HttpExceptionDto })
  @ApiResponse({ status: 401, type: HttpExceptionDto })
  async createLog(@Body() solicitacao: SysLogDTO): Promise<SysLog> {
    return this.sysLogService.createLog(solicitacao);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Apaga item da tabela de Log por ID" })
  @ApiResponse({ status: 200, isArray: true })
  @ApiResponse({ status: 400, type: HttpExceptionDto })
  @ApiResponse({ status: 401, type: HttpExceptionDto })
  async deleteById(@Param("id") id: string) {
    return this.sysLogService.deleteById(id);
  }
}
