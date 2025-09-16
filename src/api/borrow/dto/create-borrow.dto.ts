import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsDate, IsNotEmpty, IsString } from "class-validator";

export class CreateBorrowDto {
    @ApiProperty({
        type: String,
        description: 'olgandagi vaqti',
        example: new Date(),
    })
    @IsDate()
    @IsNotEmpty()
    borrowDate: Date;

    @ApiProperty({
        description: ' nechakunga berilgan',
        example: '7',
    })
    @IsDate()
    @IsNotEmpty()
    dueDate: Date;

    @ApiProperty({
        description: ' qaytarilganmi yoqmi',
        example: true,
    })
    @IsBoolean()
    @IsNotEmpty()
    overdue: boolean;
}
