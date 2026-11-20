import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { IntegrationTypeEnum } from "./integration.entity.js";
import type { User } from "./user.entity.js";
import type { Meeting } from "./meeting.entity.js";

export enum EventLocationEnumType {
  GOOGLE_MEET_AND_CALENDAR = IntegrationTypeEnum.GOOGLE_MEET_AND_CALENDER,
  ZOOM_MEETING = IntegrationTypeEnum.ZOOM_MEETING,
}

@Entity({ name: "events" })
export class Event {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", nullable: false })
  title: string;

  @Column({ type: "text", nullable: true })
  description: string | null;

  @Column({ type: "varchar", nullable: false })
  slug: string;

  @Column({ type: "boolean", default: false })
  isPrivate: boolean;

  @Column({ type: "enum", enum: EventLocationEnumType })
  locationType: EventLocationEnumType;

  @Column({ type: "uuid", nullable: false })
  userId: string;

  @ManyToOne("User", "events", { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user: User;

  @OneToMany("Meeting", "event")
  meetings: Meeting[];

  @CreateDateColumn({ type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt: Date;
}