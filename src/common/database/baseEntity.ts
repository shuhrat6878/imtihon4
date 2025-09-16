import { CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";
import { UpdateDateColumn } from "typeorm";

@Entity()
export class BaseEntity{
    @PrimaryGeneratedColumn('uuid')
    id:string

    @CreateDateColumn()
    createAt:Date

    @UpdateDateColumn()
    updateAt:Date
}