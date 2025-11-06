import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AuthModule } from 'src/auth/auth.module';
import { AccountModule } from 'src/controllers/account/account.module';
import { AuthenticationModule } from 'src/controllers/authenticate/authentication.module';
import { OrderModule } from 'src/controllers/order/order.module';
import { ProductModule } from 'src/controllers/product/product.module';
import { envSchema } from 'src/env';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'public'),
      serveRoot: '/static',
    }),
    ConfigModule.forRoot({
      validate: (env) => envSchema.parse(env),
      isGlobal: true,
    }),
    AuthModule,
    AuthenticationModule,
    AccountModule,
    ProductModule,
    OrderModule,
  ],
  providers: [PrismaService],
})
export class AppModule {}
