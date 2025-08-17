import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { hello } from '@shared/dist';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    const test = hello();
    return test;
  }
}
