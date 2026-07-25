// src/hooks/useSocket.js

import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

import useAuthStore from "@/store/authStore";
import appConfig from "@/app/appConfig";

export default function useSocket(
  namespace = ""
) {
  const socketRef = useRef(null);

  const [connected, setConnected] =
    useState(false);

  const [socketError, setSocketError] =
    useState(null);

  const { token } = useAuthStore();

  useEffect(() => {
    if (!token) return;

    const socketURL =
      namespace
        ? `${appConfig.api.baseURL}${namespace}`
        : appConfig.api.baseURL;

    socketRef.current = io(socketURL, {
      transports: ["websocket"],

      autoConnect: true,

      auth: {
        token,
      },
    });

    const socket =
      socketRef.current;

    /* ==========================
       CONNECTION EVENTS
    ========================== */

    socket.on("connect", () => {
      setConnected(true);
      setSocketError(null);

      console.log(
        "Socket connected:",
        socket.id
      );
    });

    socket.on(
      "disconnect",
      (reason) => {
        setConnected(false);

        console.log(
          "Socket disconnected:",
          reason
        );
      }
    );

    socket.on(
      "connect_error",
      (error) => {
        setSocketError(error);

        console.error(
          "Socket Error:",
          error.message
        );
      }
    );

    return () => {
      socket.disconnect();
    };
  }, [token, namespace]);

  /* ==========================
     HELPERS
  ========================== */

  const emit = (
    event,
    payload = {}
  ) => {
    socketRef.current?.emit(
      event,
      payload
    );
  };

  const on = (
    event,
    callback
  ) => {
    socketRef.current?.on(
      event,
      callback
    );
  };

  const off = (
    event,
    callback
  ) => {
    socketRef.current?.off(
      event,
      callback
    );
  };

  return {
    socket:
      socketRef.current,

    connected,

    socketError,

    emit,
    on,
    off,
  };
}