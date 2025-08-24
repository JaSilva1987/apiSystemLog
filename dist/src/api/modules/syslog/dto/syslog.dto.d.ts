export declare class SysLogDTO {
    hostname: string;
    etapa: string;
    atividade: string;
    request?: string;
    response?: string;
    status: "EXECUTADO" | "EM_ANDAMENTO" | "ERRO";
    userCriacao: string;
    dataCriacao?: Date;
    ERRO?: {
        TIPOERRO?: string;
        SMESSAGE?: string;
        SIMAGE?: string;
    };
}
