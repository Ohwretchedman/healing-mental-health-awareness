import { Message } from './messages'

export function hashStringToNumber(str: string, max: number) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash) % max
}

export function getDeviceMessage(messages: Message[], deviceSeed: string): Message {
  const index = hashStringToNumber(deviceSeed, messages.length)
  return messages[index]
}