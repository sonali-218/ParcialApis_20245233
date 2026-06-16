import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../../users/entities/user.entity";

@Entity()
export class Service {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    category: string;

    @Column('text')
    description: string;

    @Column('decimal')
    price: number;

    @ManyToOne(() => User, (user) => user.services)
    provider: User;
}