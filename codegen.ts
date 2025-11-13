import { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
    schema: [
        {
            [process.env.NEXT_PUBLIC_MAGENTO_ENDPOINT!]: {
                headers: {
                    Store: process.env.MAGENTO_STORE_CODE!,
                },
            },
        },
    ],
    documents: ['src/**/*.graphql'],
    generates: {
        './src/lib/graphql/generated/magento.ts': {
            plugins: [
                'typescript',
                'typescript-operations',
                'typescript-react-query',
            ],
            config: {
                fetcher: 'graphql-request',
                addInfiniteQuery: true,
            },
        },
        './src/lib/graphql/generated/contentful.ts': {
            plugins: [
                'typescript',
                'typescript-operations',
                'typescript-react-query',
            ],
            config: {
                fetcher: 'graphql-request',
            },
        },
    },
};

export default config;