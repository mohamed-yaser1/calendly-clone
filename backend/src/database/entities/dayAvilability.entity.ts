import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import type { Availability } from "./availability.entity.js";

export enum DayOfWeeksEnum {
  SUNDAY = "SUNDAY",
  MONDAY = "MONDAY",
  TUESDAY = "TUESDAY",
  WEDNESDAY = "WEDNESDAY",
  THURSDAY = "THURSDAY",
  FRIDAY = "FRIDAY",
  SATURDAY = "SATURDAY",
}

@Entity({ name: "day_availabilities" })
export class DayAvailability {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "enum", enum: DayOfWeeksEnum })
  day: DayOfWeeksEnum;

  @Column({ type: "timestamptz" })
  startTime: Date;

  @Column({ type: "timestamptz" })
  endTime: Date;

  @Column({ type: "boolean", default: true })
  isAvailable: boolean;

  @Column({ type: "uuid", nullable: false })
  availabilityId: string;

  @ManyToOne("Availability", "days", {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "availabilityId" })
  availability: Availability;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt: Date;
}