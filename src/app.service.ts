import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { HttpStatus, ValidationPipe } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { config } from "./config";
import cookieParser from "cookie-parser";

export class Aplication{
  static async main():Promise<void>{
    const app =await NestFactory.create(AppModule);


    app.useGlobalPipes(
      new ValidationPipe({
        whitelist:true,
        forbidNonWhitelisted:true,
        transform:true,
        errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
      })
    )
    app.use(cookieParser());

    const api = 'api';
    app.setGlobalPrefix(api);
    const configSwagger = new DocumentBuilder()
      .setTitle('Kutubxona')
      .setVersion('1.0.0')
      .addBearerAuth({
        type: 'http',
        scheme: 'Bearer',
        in: 'Header',
      })
      .build();
    const documentFactory = SwaggerModule.createDocument(app, configSwagger);
    SwaggerModule.setup(api, app, documentFactory);

    app.listen(config.API_PORT, () =>
      console.log('Server shu porta ishlayabdi', config.API_PORT),
    );




  }
}