import { Injectable } from '@nestjs/common';

@Injectable()
export class MessageFormatterService {
  date = new Date().toISOString();
  format(message: string): string {
    return `*** [${this.date}] ${message} ***`;
  }
}
