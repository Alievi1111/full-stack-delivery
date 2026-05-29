import { Module } from '@nestjs/common';

import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { CategoryModule } from './category/category.module';
import { ProductService } from './product/product.service';

@Module({
  imports: [AuthModule, UserModule, CategoryModule, ProductService],
})
export class ApiModule {}
