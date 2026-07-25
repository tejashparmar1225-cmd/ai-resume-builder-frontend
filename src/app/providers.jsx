// src/app/providers.jsx

import PropTypes from "prop-types";

import {
  QueryClientProvider,
} from "@tanstack/react-query";

import {
  ReactQueryDevtools,
} from "@tanstack/react-query-devtools";

import queryClient from "./queryClient";

import { AppToaster } from "@/components/ui/toast";

export default function Providers({
  children,
}) {
  return (
    <QueryClientProvider
      client={queryClient}
    >
      {children}

      <AppToaster />

      {import.meta.env.DEV && (
        <ReactQueryDevtools
          initialIsOpen={false}
        />
      )}
    </QueryClientProvider>
  );
}

Providers.propTypes = {
  children:
    PropTypes.node.isRequired,
};