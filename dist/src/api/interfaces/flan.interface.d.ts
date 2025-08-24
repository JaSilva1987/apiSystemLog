export interface IFlan {
    ID?: number;
    CODCOLIGADA: number;
    CODSYSCLIENTE: number;
    CODCLIFCOR: number;
    TIPOLANC: string;
    CODDOCUMENTO: number;
    DESCRICAO: string;
    VALORORIGINAL: number;
    DESCONTO?: number;
    JUROS?: number;
    MULTA?: number;
    VALORBAIXA?: number;
    CM?: number;
    IPTE?: string;
    STATUSLAN: string;
    STATUSBOL: string;
    DATAVENCTO: string;
    DATABAIXA?: Date;
    DATACADASTRO: string;
    CODBARRA?: string;
    NOSSONUMERO?: string;
    IDTRANSACAO?: string;
    URL_BOLETO?: string;
    SENDBOL?: string;
    DTREADRETORNO?: string;
    DTCANCELED?: string;
}
