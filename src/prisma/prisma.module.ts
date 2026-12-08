import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { glob } from 'fs';

@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
