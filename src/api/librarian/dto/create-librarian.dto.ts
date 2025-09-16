import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString } from "class-validator";
import { Roles } from "src/common/enum";

export class CreateLibrarianDto {
    @ApiProperty({
            type: String,
            description: 'ismi',
            example: 'Shuhrat',
        })
        @IsString()
        @IsNotEmpty()
        fullName: string;
    
        @ApiProperty({
            type: String,
            description: ' emaili',
            example: 'shuhrat@gamil.com',
        })
        @IsEmail()
        @IsNotEmpty()
        email: string;
    
        @ApiProperty({
            type: String,
            description: 'password ',
            example: 'Shuhrat123!',
        })
        @IsString()
        @IsNotEmpty()
        password: string;
    
        @ApiProperty({
            enum:Roles,
            description: 'roolsari',
            example: Roles.LIBRARIAN,
        })
        @IsNotEmpty()
        role:Roles;
}
