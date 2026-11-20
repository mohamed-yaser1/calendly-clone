import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { compareValue, hashvalue } from "../../utils/bcrypt.js";
import type { Integration } from "./integration.entity.js";
import type { Event } from "./event.entity.js";
import type { Availability } from "./availability.entity.js";
import type { Meeting } from "./meeting.entity.js";

@Entity({ name: "users" })
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", nullable: false })
  name: string;

  @Column({ type: "varchar", nullable: false, unique: true })
  username: string;

  @Column({ type: "varchar", unique: true, nullable: false })
  email: string;

  @Column({ type: "varchar", nullable: false })
  password: string;

  @Column({ type: "text", nullable: true })
  imageUrl: string | null;

  @OneToMany("Integration", "user", {
    cascade: true,
  })
  integrations: Integration[];

  @OneToMany("Event", "user", {
    cascade: true,
  })
  events: Event[];

  @OneToMany("Meeting", "user", {
    cascade: true,
  })
  meetings: Meeting[];

  @OneToOne("Availability", "user", {
    cascade: true,
  })
  availability: Availability;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt: Date;

  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    if (this.password) {
      this.password = await hashvalue(this.password);
    }
  }

  async compareValue(candidatePassword: string) {
    return compareValue(candidatePassword, this.password);
  }

  omitPassword(): Omit<User, "password"> {
    const { password, ...userWithoutPassword } = this;
    return userWithoutPassword as Omit<User, "password">;
  }
}