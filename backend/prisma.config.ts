import "dotenv/config";
import { env } from "process";

export default {
    schema: "prisma/schema.prisma",
    datasource: {
        url: env.DATABASE_URL,
    }
};
