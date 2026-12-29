export const appConfig = {
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? "CampusPulse",
  graphqlHttpUrl:
    process.env.NEXT_PUBLIC_GRAPHQL_HTTP_URL ?? "http://localhost:8000/graphql",
  graphqlWsUrl:
    process.env.NEXT_PUBLIC_GRAPHQL_WS_URL ?? "ws://localhost:8000/graphql",
  // Demo data is used until NEXT_PUBLIC_USE_MOCK_API is explicitly set to "false".
  useMockApi: process.env.NEXT_PUBLIC_USE_MOCK_API !== "false",
}
