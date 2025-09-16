import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateBookDto {

    @ApiProperty({
        type: String,
        description: 'kitob nomini kiriting',
        example: 'Yulduzli tunlar',
    })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({
        type: String,
        description: 'aftor nomi',
        example: 'Hamid',
        required: false,
    })
    @IsOptional()
    @IsString()
    author: string;

    @ApiProperty({
        type: Number,
        description: 'kitoob yili',
        example: 1998
    })
    @IsNumber()
    @IsNotEmpty()
    published_year: number;

    @ApiProperty({
        type: Boolean,
        description: 'tru yo folse',
        example: true,
    })
    @IsBoolean()
    @IsNotEmpty()
    avialable: boolean;

}
