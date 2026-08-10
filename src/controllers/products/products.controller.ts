import { Controller, Get } from '@nestjs/common';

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
}
