import { pgTable, text, timestamp, integer, boolean, uuid, pgEnum } from "drizzle-orm/pg-core";
import { user } from "./auth";

export const eventStatusEnum = pgEnum("event_status", ["draft", "published", "ongoing", "completed", "cancelled"]);
export const attendanceStatusEnum = pgEnum("attendance_status", ["registered", "checked_in", "no_show"]);

export const events = pgTable("events", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    title: text("title").notNull(),
    description: text("description"),
    startDate: timestamp("start_date").notNull(),
    endDate: timestamp("end_date").notNull(),
    location: text("location"),
    isVirtual: boolean("is_virtual").default(false).notNull(),
    maxAttendees: integer("max_attendees"),
    qrCode: text("qr_code"),
    status: eventStatusEnum("status").default("draft").notNull(),
    createdBy: text("created_by")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

export const attendees = pgTable("attendees", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    eventId: text("event_id")
        .notNull()
        .references(() => events.id, { onDelete: "cascade" }),
    userId: text("user_id")
        .references(() => user.id, { onDelete: "set null" }),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    organization: text("organization"),
    registeredAt: timestamp("registered_at")
        .$defaultFn(() => new Date())
        .notNull(),
    status: attendanceStatusEnum("status").default("registered").notNull(),
});

export const attendanceRecords = pgTable("attendance_records", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    eventId: text("event_id")
        .notNull()
        .references(() => events.id, { onDelete: "cascade" }),
    attendeeId: text("attendee_id")
        .notNull()
        .references(() => attendees.id, { onDelete: "cascade" }),
    checkInTime: timestamp("check_in_time")
        .$defaultFn(() => new Date())
        .notNull(),
    checkInMethod: text("check_in_method").notNull(), // 'qr_scan', 'manual', 'link'
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    notes: text("notes"),
});

export const eventAnalytics = pgTable("event_analytics", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    eventId: text("event_id")
        .notNull()
        .references(() => events.id, { onDelete: "cascade" }),
    totalRegistrations: integer("total_registrations").default(0).notNull(),
    totalCheckIns: integer("total_check_ins").default(0).notNull(),
    uniqueVisitors: integer("unique_visitors").default(0).notNull(),
    averageCheckInTime: timestamp("average_check_in_time"),
    lastUpdated: timestamp("last_updated")
        .$defaultFn(() => new Date())
        .notNull(),
});

// Types for TypeScript
export type Event = typeof events.$inferSelect;
export type NewEvent = typeof events.$inferInsert;
export type Attendee = typeof attendees.$inferSelect;
export type NewAttendee = typeof attendees.$inferInsert;
export type AttendanceRecord = typeof attendanceRecords.$inferSelect;
export type NewAttendanceRecord = typeof attendanceRecords.$inferInsert;
export type EventAnalytics = typeof eventAnalytics.$inferSelect;
export type NewEventAnalytics = typeof eventAnalytics.$inferInsert;