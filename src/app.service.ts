import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Conexão Frontend-Backend bem-sucedida!';
  }
}