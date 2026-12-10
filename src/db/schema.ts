import {
  integer,
  primaryKey,
  sqliteTable,
  text,
} from "drizzle-orm/sqlite-core";

export const userTable = sqliteTable("userTable", {
  id: integer("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").unique().notNull(),
  password: text("password").notNull(),
  invitedBy: integer("invitedBy"),
});

export const profileTable = sqliteTable("profileTable", {
  id: integer("id").primaryKey(),
  userId: integer("userId").notNull(),
});

export const postTable = sqliteTable("postTable", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
  authorId: integer("authorId").notNull(),
});

export const commentTable = sqliteTable("commentTable", {
  id: integer("id").primaryKey(),
  text: text("text").notNull(),
  authorId: integer("authorId").notNull(),
  postId: integer("postId").notNull(),
});

export const organizationTable = sqliteTable("organizationTable", {
  id: integer("id").primaryKey(),
  name: text("name").notNull(),
});

export const userToOrganizationTable = sqliteTable(
  "userToOrganizationTable",
  {
    userId: integer("userId").notNull(),
    organizationId: integer("organizationId").notNull(),
  },
  (table) => [primaryKey({ columns: [table.userId, table.organizationId] })],
);

export const completionTable = sqliteTable("chatTable", {
  id: integer("id").primaryKey(),
  name: text("name"),
});

export interface MessageInAPI {
  role: "user" | "assistant" | "system";
  content: string;
}

export const messageTable = sqliteTable("messageTable", {
  id: integer("id").primaryKey(),
  completionId: integer("completionId").notNull(),
  question: text("question"),
  questionDate: integer("questionDate", { mode: "timestamp" }),
  messages: text("messages", { mode: "json" }).$type<MessageInAPI[]>(),
  answer: text("answer"),
  answerDate: integer("answerDate", { mode: "timestamp" }),
  status: text("status"),
  thumb: text("thumb"),
});

export type Message = typeof messageTable.$inferSelect;
