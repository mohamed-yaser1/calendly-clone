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

export enum IntegrationProviderenum {
  GOOGLE = "GOOGLE",
  ZOOM = "ZOOM",
}

export enum IntegrationTypeEnum {
  GOOGLE_MEET_AND_CALENDER = "GOOGLE_MEET_AND_CALENDER",
  ZOOM_MEETING = "ZOOM_MEETING",
  OUTLOOK_CALENDER = "OUTLOOK_CALENDER",
}

export enum IntegrationCategoryEnum {
  CALENDER_AND_VIDEO_CONFERENCING = "CALENDER_AND_VIDEO_CONFERENCING",
  VIDEO_CONFERENCING = "VIDEO_CONFERENCING",
  CALENDER = "CALENDER",
}

interface GoogleMeetAndCalenderMetadata {
  scope: string;
  token_type: string;
}

interface ZoomMetadats {}

type IntegrationMetadata = GoogleMeetAndCalenderMetadata | ZoomMetadats;

@Entity({ name: "integrations" })
export class Integration {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "enum", enum: IntegrationProviderenum })
  provider: IntegrationProviderenum;

  @Column({ type: "enum", enum: IntegrationCategoryEnum })
  category: IntegrationCategoryEnum;

  @Column({ type: "enum", enum: IntegrationTypeEnum })
  app_type: IntegrationTypeEnum;

  @Column({ type: "text", nullable: true })
  access_token: string | null;

  @Column({ type: "text", nullable: true })
  refresh_token: string | null;

  @Column({ type: "bigint", nullable: true })
  expire_date: number | null;

  @Column({ type: "json" })
  metadata: IntegrationMetadata;

  @Column({ type: "boolean", default: true })
  isConnected: boolean;

  @Column({ type: "uuid", nullable: false })
  userId: string;

  @ManyToOne("User", "integrations", { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user: User;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt: Date;
}