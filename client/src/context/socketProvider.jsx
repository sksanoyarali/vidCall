import React from 'react'
import { useContext } from 'react'
import { useMemo } from 'react'
import { createContext } from 'react'
import { io } from 'socket.io-client'
const socketContext = createContext(null)

export const SocketProvider = (props) => {
  const socket = useMemo(() => io('localhost:8000'), [])
  return (
    <socketContext.Provider value={socket}>
      {props.children}
    </socketContext.Provider>
  )
}

export const useSocket = () => {
  const socket = useContext(socketContext)
  return socket
}
