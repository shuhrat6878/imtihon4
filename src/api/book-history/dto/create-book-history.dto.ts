import { ApiProperty } from "@nestjs/swagger";
import { IsDate, IsEnum, IsNotEmpty } from "class-validator";
import { Mament } from "src/common/enum";

export class CreateBookHistoryDto {
    @ApiProperty({
        enum: Mament,
        description: "borrow yoki return",
        example: Mament,
    })
    @IsNotEmpty()
    action: Mament

    @ApiProperty({
        type:Date,
        description:'vaqt ti',
        example:new Date
    })
    @IsDate()
    date:Date
}
