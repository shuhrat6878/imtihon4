import { BaseEntity } from "src/common/database/baseEntity"
import { Column, ManyToOne } from "typeorm"
import { User } from "./user.entity"
import { Borrow } from "./borrow.entity"
import { BookHistory } from "./book-history.entity"

export class Book extends BaseEntity {
    @Column({ type: 'varchar' })
    title: string

    @Column({ type: 'varchar', unique: true, default: '' })
    author: string

    @Column({ type: 'int', nullable :true})
    publishedYear: number

    @ManyToOne(()=> Borrow, (borrow)=> borrow.bookId)
    borrowId: Borrow

    @ManyToOne(()=> BookHistory, (history)=> history.bookId)
    bookHisId: BookHistory
}
