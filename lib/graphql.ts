import { GraphQLClient } from "graphql-request";

const endpoint =
    process.env.NODE_ENV === "development"
        ? "http://my-blog.local/graphql"
        : "https://lean-tortoise.localsite.io/graphql";

export const client = new GraphQLClient(endpoint, {
    headers: {
        Authorization: `Basic ${Buffer.from("omelet:abundant").toString("base64")}`,
    },
});