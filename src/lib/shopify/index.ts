/**
 * Shopify Storefront API Client
 * 
 * Headless Shopify integration for product catalog and checkout.
 */

const SHOPIFY_DOMAIN = process.env.EXPO_PUBLIC_SHOPIFY_DOMAIN || 'storyverse.myshopify.com';
const STOREFRONT_ACCESS_TOKEN = process.env.EXPO_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || '';

const STOREFRONT_API_VERSION = '2024-01';

interface ShopifyResponse<T> {
  data: T | null;
  errors?: Array<{ message: string }>;
}

async function storefrontQuery<T>(query: string, variables: Record<string, unknown> = {}): Promise<ShopifyResponse<T>> {
  try {
    const response = await fetch(
      `https://${SHOPIFY_DOMAIN}/api/${STOREFRONT_API_VERSION}/graphql.json`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Storefront-Access-Token': STOREFRONT_ACCESS_TOKEN,
        },
        body: JSON.stringify({ query, variables }),
      }
    );

    const json = await response.json();
    return json;
  } catch (error) {
    return {
      data: null,
      errors: [{ message: error instanceof Error ? error.message : 'Unknown error' }],
    };
  }
}

// Product Types
export interface Product {
  id: string;
  title: string;
  description: string;
  handle: string;
  images: { url: string; altText?: string }[];
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  variants: {
    id: string;
    title: string;
    price: {
      amount: string;
      currencyCode: string;
    };
  }[];
}

// Fetch all products
export async function getProducts(): Promise<Product[]> {
  const query = `
    query GetProducts {
      products(first: 20) {
        edges {
          node {
            id
            title
            description
            handle
            images(first: 5) {
              edges {
                node {
                  url
                  altText
                }
              }
            }
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            variants(first: 10) {
              edges {
                node {
                  id
                  title
                  price {
                    amount
                    currencyCode
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  const response = await storefrontQuery<{
    products: {
      edges: Array<{
        node: {
          id: string;
          title: string;
          description: string;
          handle: string;
          images: { edges: Array<{ node: { url: string; altText?: string } }> };
          priceRange: { minVariantPrice: { amount: string; currencyCode: string } };
          variants: {
            edges: Array<{
              node: {
                id: string;
                title: string;
                price: { amount: string; currencyCode: string };
              };
            }>;
          };
        };
      }>;
    };
  }>(query);

  if (!response.data?.products) {
    return [];
  }

  return response.data.products.edges.map((edge) => ({
    id: edge.node.id,
    title: edge.node.title,
    description: edge.node.description,
    handle: edge.node.handle,
    images: edge.node.images.edges.map((img) => img.node),
    priceRange: edge.node.priceRange,
    variants: edge.node.variants.edges.map((v) => v.node),
  }));
}

// Create checkout
export interface Checkout {
  id: string;
  webUrl: string;
  lineItems: Array<{
    id: string;
    title: string;
    quantity: number;
  }>;
}

export async function createCheckout(variantId: string, quantity: number = 1): Promise<Checkout | null> {
  const query = `
    mutation CreateCheckout($input: CheckoutCreateInput!) {
      checkoutCreate(input: $input) {
        checkout {
          id
          webUrl
          lineItems(first: 10) {
            edges {
              node {
                id
                title
                quantity
              }
            }
          }
        }
        checkoutUserErrors {
          code
          field
          message
        }
      }
    }
  `;

  const response = await storefrontQuery<{
    checkoutCreate: {
      checkout: {
        id: string;
        webUrl: string;
        lineItems: {
          edges: Array<{
            node: { id: string; title: string; quantity: number };
          }>;
        };
      };
    };
  }>(query, {
    input: {
      lineItems: [{ variantId, quantity }],
    },
  });

  if (!response.data?.checkoutCreate?.checkout) {
    return null;
  }

  const checkout = response.data.checkoutCreate.checkout;
  return {
    id: checkout.id,
    webUrl: checkout.webUrl,
    lineItems: checkout.lineItems.edges.map((edge) => edge.node),
  };
}

export default {
  getProducts,
  createCheckout,
};

