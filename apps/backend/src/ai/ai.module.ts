import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { CodeGeneratorService } from './code-generator.service';
import { CodeParserService } from './code-parser.service';

@Module({
  imports: [ConfigModule],
  controllers: [AiController],
  providers: [AiService, CodeGeneratorService, CodeParserService],
  exports: [AiService, CodeGeneratorService],
})
export class AiModule {}
