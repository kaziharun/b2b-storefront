import { GraphQLClient } from 'graphql-request';

// Create a function to get the Magento client safely
export function getMagentoClient() {
    const endpoint = process.env.NEXT_PUBLIC_MAGENTO_ENDPOINT;
    const storeCode = process.env.MAGENTO_STORE_CODE;

    // Return null if environment variables are not set (for build time)
    if (!endpoint || !storeCode) {
        return null;
    }

    return new GraphQLClient(endpoint, {
        headers: {
            Store: storeCode,
        },
    });
}

// Export the client instance
export const magentoClient = getMagentoClient();