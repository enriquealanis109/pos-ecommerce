import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { PrismaService } from '../prisma/prisma.service';
import { CategoriaService } from '../categoria/categoria.service';

@Injectable()
export class ProductoService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly categoriaService: CategoriaService,
  ) {}

  async create(createProductoDto: CreateProductoDto) {
    await this.categoriaService.findOne(createProductoDto.categoriaId);
    return this.prisma.producto.create({ data: createProductoDto });
  }

  findAll() {
    return this.prisma.producto.findMany({ include: { categoria: true } });
  }

  async findOne(id: number) {
    const producto = await this.prisma.producto.findUnique({
      where: { id },
      include: { categoria: true },
    });
    if (!producto) throw new NotFoundException(`El producto ${id} no existe`);
    return producto;
  }

  async update(id: number, updateProductoDto: UpdateProductoDto) {
    if (updateProductoDto.categoriaId) {
      await this.categoriaService.findOne(updateProductoDto.categoriaId);
    }
    return this.prisma.producto.update({
      where: { id },
      data: updateProductoDto,
    });
  }

  remove(id: number) {
    return this.prisma.producto.delete({ where: { id } });
  }
}
