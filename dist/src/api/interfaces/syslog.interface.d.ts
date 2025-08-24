export interface ISyslog {
    ID?: number;
    CODSYSCLIENTE: number;
    CODEMPRESA: number;
    CUSTOMID?: string;
    MESSAGEM: string;
    BOT: string;
    TO?: string;
    STATUS: "AWAIT" | "SUCCESS" | "ERRO";
    RETORNO: string;
    VISIVEL: "N" | "S";
    RECCREATEDON: Date;
    RECCREATEDBY: string;
    RECMODIFIEDON: Date;
    RECMODIFIEDBY: string;
}
