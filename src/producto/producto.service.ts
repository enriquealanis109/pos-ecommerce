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

  catalogoPublico() {
    return this.prisma.producto.findMany({
      where: { stock: { gt: 0 } },
      select: {
        id: true,
        nombre: true,
        descripcion: true,
        precioVenta: true,
        stock: true,
        categoria: { select: { id: true, nombre: true } },
      },
    });
  }

  async catalogoDetalle(id: number) {
    const producto = await this.prisma.producto.findFirst({
      where: { id, stock: { gt: 0 } },
      select: {
        id: true,
        nombre: true,
        descripcion: true,
        precioVenta: true,
        stock: true,
        categoria: { select: { id: true, nombre: true } },
      },
    });
    if (!producto) {
      throw new NotFoundException(`El producto ${id} no está disponible`);
    }
    return producto;
  }
}
