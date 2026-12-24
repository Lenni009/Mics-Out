import { integer, primaryKey, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const votes = sqliteTable('votes', {
  voteId: integer().primaryKey({ autoIncrement: true }),
  isOpen: integer({ mode: 'boolean' }).notNull().default(false),
});

export const users = sqliteTable('users', {
  userId: text().primaryKey(),
});

export const ballots = sqliteTable(
  'ballots',
  {
    userId: text().notNull(),
    voteId: integer().notNull(),
    vote: integer().notNull(), // option that was voted for
  },
  (t) => [primaryKey({ columns: [t.userId, t.voteId] })],
);
