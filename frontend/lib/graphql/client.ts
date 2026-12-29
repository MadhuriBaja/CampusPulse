import { appConfig } from "@/lib/config"

interface GraphQLResponse<T> {
  data?: T
  errors?: { message: string }[]
}

export async function graphqlRequest<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  const response = await fetch(appConfig.graphqlHttpUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  })

  if (!response.ok) {
    throw new Error(`GraphQL request failed with status ${response.status}`)
  }

  const json = (await response.json()) as GraphQLResponse<T>
  if (json.errors?.length) {
    throw new Error(json.errors[0].message)
  }
  if (!json.data) {
    throw new Error("GraphQL response did not contain data")
  }
  return json.data
}

// Minimal client for the "graphql-transport-ws" protocol, which Strawberry supports.
// Returns an unsubscribe function.
export function graphqlSubscribe<T>(
  query: string,
  onData: (data: T) => void,
  onError?: (error: Error) => void,
  variables?: Record<string, unknown>,
): () => void {
  const socket = new WebSocket(appConfig.graphqlWsUrl, "graphql-transport-ws")
  const subscriptionId = "issue-events"

  socket.onopen = () => {
    socket.send(JSON.stringify({ type: "connection_init" }))
  }

  socket.onmessage = (event) => {
    const message = JSON.parse(event.data)
    switch (message.type) {
      case "connection_ack":
        socket.send(
          JSON.stringify({
            id: subscriptionId,
            type: "subscribe",
            payload: { query, variables },
          }),
        )
        break
      case "next":
        if (message.payload?.data) onData(message.payload.data as T)
        break
      case "error":
        onError?.(new Error(message.payload?.[0]?.message ?? "Subscription error"))
        break
      case "ping":
        socket.send(JSON.stringify({ type: "pong" }))
        break
    }
  }

  socket.onerror = () => onError?.(new Error("Could not connect to the GraphQL WebSocket"))

  return () => {
    if (socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({ id: subscriptionId, type: "complete" }))
    }
    socket.close()
  }
}
