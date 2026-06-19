import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  app.enableCors({
    origin: true,
    methods: 'GET,POST,PUT,DELETE,PATCH',
    allowedHeaders: '*',
    credentials: true,
  });
  
  const port = process.env.PORT || 3000;
  await app.listen(port,'0.0.0.0');
  const url = await app.getUrl();
  const logger = new Logger('Bootstrap')
  logger.log(`Application is running on : ${url}`);
}
bootstrap();
