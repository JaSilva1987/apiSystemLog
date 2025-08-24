import { ApiProperty } from "@nestjs/swagger";

export class SysLogDTO {
  @ApiProperty({
    description: "Nome do host que gerou o log",
    type: String,
    example: "server01",
  })
  hostname: string;

  @ApiProperty({
    description: "Etapa do processo",
    type: String,
    example: "Importação de Dados",
  })
  etapa: string;

  @ApiProperty({
    description: "Atividade realizada",
    type: String,
    example: "Validação de Arquivo",
  })
  atividade: string;

  @ApiProperty({
    description: "Conteúdo da requisição",
    type: String,
    required: false,
    example: '{"param1":"valor","param2":"valor"}',
  })
  request?: string;

  @ApiProperty({
    description: "Conteúdo da resposta",
    type: String,
    required: false,
    example: '{"status":"ok"}',
  })
  response?: string;

  @ApiProperty({
    description: "Status da execução (EXECUTADO, EM_ANDAMENTO ou ERRO)",
    enum: ["EXECUTADO", "EM_ANDAMENTO", "ERRO"],
    example: "EXECUTADO",
  })
  status: "EXECUTADO" | "EM_ANDAMENTO" | "ERRO";

  @ApiProperty({
    description: "Usuário que criou o registro",
    type: String,
    example: "admin",
  })
  userCriacao: string;

  @ApiProperty({
    description: "Data de criação do log",
    type: String,
    format: "date-time",
    required: false,
  })
  dataCriacao?: Date;

  // Novo objeto opcional para erros
  @ApiProperty({
    description:
      "Informações do erro (somente se status for ERRO para os demais será desconsiderado)",
    type: Object,
    required: false,
    example: {
      TIPOERRO: "001",
      SMESSAGE: "Falha ao processar arquivo",
      SIMAGE: "imagem_erro.png",
    },
  })
  ERRO?: {
    TIPOERRO?: string;
    SMESSAGE?: string;
    SIMAGE?: string;
  };
}
