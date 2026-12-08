import {
  ArgumentsHost,
  Catch,
  ConflictException,
  ExceptionFilter,
  NotFoundException,
} from '@nestjs/common';
import type { Response } from 'express';
import { Prisma } from '../generated/prisma/client';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    let httpException: ConflictException | NotFoundException;

    switch (exception.code) {
      case 'P2002':
        httpException = new ConflictException(
          'Ya existe un registro con ese valor único',
        );
        break;
      case 'P2025':
        httpException = new NotFoundException('Registro no encontrado');
        break;
      case 'P2003':
        httpException = new ConflictException(
          'No se puede completar: el registro tiene datos relacionados',
        );
        break;
      default:
        throw exception; // si no lo conocemos, que siga su curso
    }

    const response = host.switchToHttp().getResponse<Response>();
    response
      .status(httpException.getStatus())
      .json(httpException.getResponse());
  }
}
