const DEFAULT_API_BASE_URL = "https://jsonplaceholder.typicode.com";

export const env = {
  API_BASE_URL: process.env.API_BASE_URL || DEFAULT_API_BASE_URL,
};
