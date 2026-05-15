import { Client } from "pg";
export const client = await new Client({
  connectionString:
    "postgresql://neondb_owner:npg_SFkal4TBpZ9D@ep-crimson-night-aowznk5m-pooler.c-2.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
}).connect();
