// src/app/queryClient.js

import { QueryClient, QueryCache } from "@tanstack/react-query";
import { showErrorToast } from "@/components/ui/toast";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
    },
  },

  queryCache: new QueryCache({
    onError: (error) => {
      showErrorToast(error?.message || "Request Failed");
    },
  }),
});

export default queryClient;