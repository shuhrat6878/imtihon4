import { Repository } from "typeorm";
import { Book } from "../entity/book.entity";

export type BookwRepository = Repository<Book>