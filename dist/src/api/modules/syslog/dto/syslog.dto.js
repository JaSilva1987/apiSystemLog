"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SysLogDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
class SysLogDTO {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Nome do host que gerou o log",
        type: String,
        example: "server01",
    }),
    __metadata("design:type", String)
], SysLogDTO.prototype, "hostname", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Etapa do processo",
        type: String,
        example: "Importação de Dados",
    }),
    __metadata("design:type", String)
], SysLogDTO.prototype, "etapa", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Atividade realizada",
        type: String,
        example: "Validação de Arquivo",
    }),
    __metadata("design:type", String)
], SysLogDTO.prototype, "atividade", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Conteúdo da requisição",
        type: String,
        required: false,
        example: '{"param1":"valor","param2":"valor"}',
    }),
    __metadata("design:type", String)
], SysLogDTO.prototype, "request", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Conteúdo da resposta",
        type: String,
        required: false,
        example: '{"status":"ok"}',
    }),
    __metadata("design:type", String)
], SysLogDTO.prototype, "response", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Status da execução (EXECUTADO, EM_ANDAMENTO ou ERRO)",
        enum: ["EXECUTADO", "EM_ANDAMENTO", "ERRO"],
        example: "EXECUTADO",
    }),
    __metadata("design:type", String)
], SysLogDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Usuário que criou o registro",
        type: String,
        example: "admin",
    }),
    __metadata("design:type", String)
], SysLogDTO.prototype, "userCriacao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Data de criação do log",
        type: String,
        format: "date-time",
        required: false,
    }),
    __metadata("design:type", Date)
], SysLogDTO.prototype, "dataCriacao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Informações do erro (somente se status for ERRO para os demais será desconsiderado)",
        type: Object,
        required: false,
        example: {
            TIPOERRO: "001",
            SMESSAGE: "Falha ao processar arquivo",
            SIMAGE: "imagem_erro.png",
        },
    }),
    __metadata("design:type", Object)
], SysLogDTO.prototype, "ERRO", void 0);
exports.SysLogDTO = SysLogDTO;
//# sourceMappingURL=syslog.dto.js.map