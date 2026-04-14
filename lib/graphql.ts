import { GraphQLClient } from "graphql-request";

const endpoint = "https://lean-tortoise.localsite.io/graphql";

// encode username:password
const credentials = Buffer.from("omelet:abundant").toString("base64");

export const client = new GraphQLClient(endpoint, {
    headers: {
        Authorization: `Basic ${credentials}`,
    },
});