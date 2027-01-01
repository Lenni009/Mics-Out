import { integer, primaryKey, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { defaultRefreshInterval } from '#shared/variables/polling';
import { useRuntimeConfig } from 'nuxt/server';

export const votes = sqliteTable('votes', {
  voteId: integer().primaryKey({ autoIncrement: true }),
  isOpen: integer({ mode: 'boolean' }).notNull().default(false),
  showResult: integer({ mode: 'boolean' }).notNull().default(false),
  question: text().notNull(),
  isDeleted: integer({ mode: 'boolean' }).notNull().default(false),
});

export const users = sqliteTable('users', {
  userId: text().primaryKey(),
});

export const voteOptions = sqliteTable('vote_options', {
  optionId: integer().primaryKey({ autoIncrement: true }),
  voteId: integer()
    .notNull()
    .references(() => votes.voteId),
  optionText: text().notNull(),
  optionImage: text(),
  isDeleted: integer({ mode: 'boolean' }).notNull().default(false),
});

export const ballots = sqliteTable(
  'ballots',
  {
    userId: text().notNull(),
    voteId: integer().notNull(),
    vote: integer()
      .notNull()
      .references(() => voteOptions.optionId), // option that was voted for
  },
  (t) => [primaryKey({ columns: [t.userId, t.voteId] })],
);

export const config = sqliteTable('config', {
  id: integer().primaryKey({ autoIncrement: true }),
  pollingInterval: integer().notNull().default(defaultRefreshInterval),
  apiKey: text().notNull().default(useRuntimeConfig().apiKey),
  adminPassword: text().notNull().default(useRuntimeConfig().basicAuthPassword),
});
