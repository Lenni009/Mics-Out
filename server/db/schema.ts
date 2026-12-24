import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const votes = sqliteTable('votes', {
  voteId: integer().primaryKey({ autoIncrement: true }),
  isOpen: integer({ mode: 'boolean' }).notNull().default(false),
});

export const users = sqliteTable('users', {
  userId: text().primaryKey(),
  lastVotedIn: integer().references(() => votes.voteId), // holds the last voteId that was voted in
});
