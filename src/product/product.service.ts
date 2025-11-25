import { Injectable } from '@nestjs/common';
import { Product } from './types';

@Injectable()
export class ProductService {
  private products: Product[] = [
    {
      id: '1',
      name: 'A',
      price: 20,
    },
    {
      id: '2',
      name: 'B',
      price: 30,
    },
    {
      id: '3',
      name: 'С',
      price: 40,
    },
  ];

  public findAll() {
    return this.products;
  }
}
