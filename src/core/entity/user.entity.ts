import { Roles } from "src/common/enum";
import { BaseEntity, Column, OneToMany } from "typeorm";
import { Borrow } from "./borrow.entity";
import { BookHistory } from "./book-history.entity";

export class User extends BaseEntity {
    @Column({type: 'varchar'})
    fullName:string

    @Column({type:'varchar',unique:true , default:''})
    email:string

    @Column({type:'varchar',})
    password:string

    @Column({type:'enum',enum:Roles, default:Roles.READER})
    role:Roles

    @OneToMany(()=> Borrow , (borrow)=> borrow.userId)
    borrowId:Borrow

    @OneToMany(()=> BookHistory, (book)=> book.userId)
    bookHistoryId:BookHistory
  id: string;
  hashed_password: any;
}
