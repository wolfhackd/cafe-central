import { BadRequestException, ValidationPipe } from '@nestjs/common';
import type { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { ProductController } from './product.controller.js';
import { ProductService } from './product.service.js';
import { ProductRepository } from './product.repository.js';
import { CategoryRepository } from '../category/category.repository.js';
import type { Product } from './interfaces.js';
import { CreateProductDto } from './interfaces.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';

describe('ProductController', () => {
    let controller: ProductController;
    let app: INestApplication;
    let createProduct: ReturnType<typeof vi.fn>;
    let findProductById: ReturnType<typeof vi.fn>;
    let deleteProductById: ReturnType<typeof vi.fn>;

    beforeEach(async () => {
        createProduct = vi.fn();
        findProductById = vi.fn();
        deleteProductById = vi.fn().mockResolvedValue(true);
        const moduleBuilder = Test.createTestingModule({
            controllers: [ProductController],
            providers: [
                ProductService,
                {
                    provide: ProductRepository,
                    useValue: { createProduct, findProductById, deleteProductById },
                },
                {
                    provide: CategoryRepository,
                    useValue: {
                        findCategoryById: vi.fn().mockResolvedValue({
                            id: '550e8400-e29b-41d4-a716-446655440000',
                            name: 'Coffee',
                        }),
                    },
                },
            ],
        });
        const module: TestingModule = await moduleBuilder
            .overrideGuard(JwtAuthGuard)
            .useValue({ canActivate: () => true })
            .overrideGuard(RolesGuard)
            .useValue({ canActivate: () => true })
            .compile();

        controller = module.get<ProductController>(ProductController);
        app = module.createNestApplication();
        await app.init();
    });

    afterEach(async () => {
        await app.close();
    });

    it('validates HTTP request bodies before calling the service', async () => {
        await request(app.getHttpServer())
            .post('/product')
            .send({
                name: '',
                description: 'Espresso',
                price: '2.50',
                categoryId: '550e8400-e29b-41d4-a716-446655440000',
                imageUrl: 'https://example.com/coffee.jpg',
            })
            .expect(400);

        expect(createProduct).not.toHaveBeenCalled();
    });

    it('validates and normalizes a valid product body', async () => {
        const product: Product = {
            id: '550e8400-e29b-41d4-a716-446655440001',
            name: 'Coffee',
            description: 'Espresso',
            price: 2.5,
            categoryId: '550e8400-e29b-41d4-a716-446655440000',
            imageUrl: 'https://example.com/coffee.jpg',
        };
        createProduct.mockResolvedValue(product);

        const pipe = new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
        });
        const validatedBody = await pipe.transform(
            {
                name: ' Coffee ',
                description: ' Espresso ',
                price: '2.50',
                categoryId: '550e8400-e29b-41d4-a716-446655440000',
                imageUrl: ' https://example.com/coffee.jpg ',
            },
            { type: 'body', metatype: CreateProductDto, data: undefined },
        );

        await expect(controller.createProduct(validatedBody)).resolves.toBe(product);
        expect(createProduct).toHaveBeenCalledWith({
            name: 'Coffee',
            description: 'Espresso',
            price: '2.50',
            categoryId: '550e8400-e29b-41d4-a716-446655440000',
            imageUrl: 'https://example.com/coffee.jpg',
        });
    });

    it('rejects malformed decimal strings in the request schema', async () => {
        const pipe = new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
        });

        await expect(
            pipe.transform(
                {
                    name: 'Coffee',
                    description: 'Espresso',
                    price: '12abc',
                    categoryId: '550e8400-e29b-41d4-a716-446655440000',
                    imageUrl: 'https://example.com/coffee.jpg',
                },
                { type: 'body', metatype: CreateProductDto, data: undefined },
            ),
        ).rejects.toThrow();

        expect(createProduct).not.toHaveBeenCalled();
    });

    it('rejects zero price in the service', async () => {
        const pipe = new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
        });
        const validatedBody = await pipe.transform(
            {
                name: 'Coffee',
                description: 'Espresso',
                price: '0.00',
                categoryId: '550e8400-e29b-41d4-a716-446655440000',
                imageUrl: 'https://example.com/coffee.jpg',
            },
            { type: 'body', metatype: CreateProductDto, data: undefined },
        );

        await expect(controller.createProduct(validatedBody)).rejects.toBeInstanceOf(BadRequestException);
        expect(createProduct).not.toHaveBeenCalled();
    });

    it('returns a product by ID', async () => {
        const product: Product = {
            id: '550e8400-e29b-41d4-a716-446655440001',
            name: 'Coffee',
            description: 'Espresso',
            price: 2.5,
            categoryId: '550e8400-e29b-41d4-a716-446655440000',
            imageUrl: 'https://example.com/coffee.jpg',
        };
        findProductById.mockResolvedValue(product);

        await request(app.getHttpServer())
            .get('/product/550e8400-e29b-41d4-a716-446655440001')
            .expect(200, product);
    });

    it('returns 404 when a product ID does not exist', async () => {
        findProductById.mockResolvedValue(null);

        await request(app.getHttpServer())
            .get('/product/550e8400-e29b-41d4-a716-446655440002')
            .expect(404);
    });

    it('deletes an existing product', async () => {
        await request(app.getHttpServer())
            .delete('/product/550e8400-e29b-41d4-a716-446655440001')
            .expect(200);

        expect(deleteProductById).toHaveBeenCalledWith('550e8400-e29b-41d4-a716-446655440001');
    });

    it('returns 404 when deleting a product ID that does not exist', async () => {
        deleteProductById.mockResolvedValue(false);

        await request(app.getHttpServer())
            .delete('/product/550e8400-e29b-41d4-a716-446655440002')
            .expect(404);
    });
});
