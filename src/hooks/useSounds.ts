import { useCallback, useEffect, useRef } from 'react'
import musicUrl from '../assets/music.mp3'
import successUrl from '../assets/success.mp3'

type Sounds = { music: HTMLAudioElement; success: HTMLAudioElement }

function createAudio(url: string, volume: number): HTMLAudioElement {
  const audio = new Audio(url)
  audio.volume = volume
  return audio
}

/** Browsers reject play() before the first user interaction; that is expected. */
function play(audio: HTMLAudioElement | undefined): void {
  audio?.play().catch(() => {})
}

export function useSounds() {
  const soundsRef = useRef<Sounds | null>(null)

  useEffect(() => {
    const sounds = { music: createAudio(musicUrl, 0.2), success: createAudio(successUrl, 0.1) }
    soundsRef.current = sounds
    play(sounds.music)
    return () => {
      sounds.music.pause()
      sounds.success.pause()
      soundsRef.current = null
    }
  }, [])

  const playMusic = useCallback(() => play(soundsRef.current?.music), [])
  const pauseMusic = useCallback(() => soundsRef.current?.music.pause(), [])
  const playSuccess = useCallback(() => play(soundsRef.current?.success), [])

  return { playMusic, pauseMusic, playSuccess }
}
