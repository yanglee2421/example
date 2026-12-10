import * as consts from "@/lib/constants";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseSync } from "expo-sqlite";
import { relations } from "./relations";

const client = openDatabaseSync(consts.databaseName, {
  // useLiveQuery need this option to be set to true
  enableChangeListener: true,
});

export const db = drizzle(client, { relations });
