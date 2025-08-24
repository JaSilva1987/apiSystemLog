import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema({ collection: "syslog", timestamps: true })
export class SysLog extends Document {
  @Prop({ required: true })
  message: string;

  @Prop({ required: true })
  level: string; // Ex: 'info', 'error', 'warn'

  @Prop({ type: Object })
  metadata: Record<string, any>; // Dados adicionais
}

export const SysLogSchema = SchemaFactory.createForClass(SysLog);
