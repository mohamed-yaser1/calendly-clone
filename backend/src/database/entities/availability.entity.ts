import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import type { User } from "./user.entity.js";
import type { DayAvailability } from "./dayAvilability.entity.js";

@Entity({ name: "availabilities" })
export class Availability {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "int", default: 30 })
  timeGap: number;

  @Column({ type: "uuid", nullable: false, unique: true })
  userId: string;

  @OneToOne("User", "availability", { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user: User;

  @OneToMany("DayAvailability", "availability", { cascade: true })
  days: DayAvailability[];

  @CreateDateColumn({ type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt: Date;
}