import { Controller, Get, Param } from '@nestjs/common';

@Controller('products')
export class ProductsController {

    @Get()
    getHelloInProducts(): string {
        return "Estamos en Productos";
    }

    @Get("hot")
    getHotProducts(): string {
        return "Mira los productos mas calientes";
    }

    @Get(':id')
    find(@Param() params) {
        return `Estas consultando el producto ${params.id}`;
    }

    @Get(':id/:size')
    findWithSize(@Param() params) {
        return `Estas consultando el producto ${params.id}, pero su tamaño es: ${params.size}`;
    }

    @Get(':id')
    findByID(@Param('id') id: number) {
        return `Estas consultando el producto ${id}`;
    }

    @Get(':id/:size')
    findWithSizeID(@Param('id') id: number, @Param('size') size: string) {
        return `Estas consultando el producto ${id}, pero su tamaño es: ${size}`;
    }
}
