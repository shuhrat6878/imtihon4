import { BaseEntity } from "src/common/database/baseEntity";
import { Mament } from "src/common/enum";
import { Column, ManyToOne } from "typeorm";
import { User } from "./user.entity";
import { Book } from "./book.entity";

export class BookHistory  extends BaseEntity{
    @Column({type: 'enum'})
    action:Mament

    @Column({type:'datetime'})
    date:Date

    @ManyToOne(()=> User, (user)=> user.bookHistoryId)
    userId:User

    @ManyToOne(()=> Book, (user)=> user.bookHisId)
    bookId:Book
}


