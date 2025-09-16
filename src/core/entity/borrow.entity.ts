import { BaseEntity } from "src/common/database/baseEntity"
import { Column, ManyToMany, ManyToOne } from "typeorm"
import { User } from "./user.entity"
import { Book } from "./book.entity"

export class Borrow extends BaseEntity {
        @Column({type:'datetime', default:new Date()})
        borrowDdate:Date
    
        @Column({type:'datetime'})
        dueDate:Date
    
        @Column({type:'datetime',nullable:true})
        returnDdate:Date

        @Column({type:'boolean',default : false})
        overdue:boolean
      
        @ManyToOne(()=> User , (user)=> user.borrowId)
        userId: User

        @ManyToOne(()=> Book , (book)=> book.borrowId)
        bookId: Book
    
    
    
}
