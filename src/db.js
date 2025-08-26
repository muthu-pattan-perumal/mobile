// src/db.js
import { neon } from "@neondatabase/serverless";

const sql = neon("postgresql://neondb_owner:npg_e7d9RJbOlpEj@ep-frosty-darkness-a8ab771i-pooler.eastus2.azure.neon.tech/neondb?sslmode=require");

export default sql;
