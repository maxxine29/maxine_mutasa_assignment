import { GraphQLClient } from 'graphql-request';

export const client = new GraphQLClient(
    'http://my-blog.local/graphql'
);

