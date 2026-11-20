import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import type { User } from "./user.entity.js";
import type { Event } from "./event.entity.js";

export enum MeetingStatus {
  SCHEDULED = "SCHEDULED",
  CANCELED = "CANCELED",
}

@Entity({ name: "meetings" })
export class Meeting {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", nullable: false })
  guestName: string;

  @Column({ type: "varchar", nullable: false })
  guestEmail: string;

  @Column({ type: "text", nullable: true })
  additionalInfo: string | null;

  @Column({ type: "timestamptz" })
  startTime: Date;

  @Column({ type: "timestamptz" })
  endTime: Date;

  @Column({ type: "varchar", nullable: false })
  meetLink: string;

  @Column({ type: "varchar", nullable: false })
  calenderEventID: string;

  @Column({
    type: "enum",
    enum: MeetingStatus,
    default: MeetingStatus.SCHEDULED,
  })
  status: MeetingStatus;

  @Column({ type: "uuid", nullable: false })
  userId: string;

  @ManyToOne("User", "meetings", { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user: User;

  @Column({ type: "uuid", nullable: false })
  eventId: string;

  @ManyToOne("Event", "meetings", { onDelete: "CASCADE" })
  @JoinColumn({ name: "eventId" })
  event: Event;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt: Date;
}