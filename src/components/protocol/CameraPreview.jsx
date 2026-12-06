import { useEffect, useRef, useState } from 'react'
import { Camera, CameraOff, LoaderCircle, ShieldCheck } from 'lucide-react'

import Button from '../ui/Button'

export default function CameraPreview() {
  const videoRef = useRef(null)
  const mountedRef = useRef(false)

  const [stream, setStream] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    if (!stream) return

    const videoElement = videoRef.current
    if (!videoElement) return

    videoElement.srcObject = stream

    return () => {
      stream.getTracks().forEach((track) => track.stop())
      videoElement.srcObject = null
    }
  }, [stream])

  async function startCamera() {
    setError('')

    if (!navigator.mediaDevices?.getUserMedia) {
      setError(
        'Camera access is unavailable. Use a supported browser and a secure connection (HTTPS or localhost).',
      )
      return
    }

    setLoading(true)

    try {
      const cameraStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      })

      if (!mountedRef.current) {
        cameraStream.getTracks().forEach((track) => track.stop())
        return
      }

      setStream(cameraStream)
    } catch (cameraError) {
      if (!mountedRef.current) return

      if (cameraError.name === 'NotAllowedError') {
        setError('Camera permission was denied. Allow camera access in your browser settings and try again.')
      } else if (cameraError.name === 'NotFoundError') {
        setError('No camera was found on this device.')
      } else if (cameraError.name === 'NotReadableError') {
        setError('Your camera may already be in use by another application.')
      } else {
        setError('The camera could not be started. Please try again.')
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false)
      }
    }
  }

  function stopCamera() {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      setStream(null)
    }
  }

  return (
    <div className="space-y-4">
      <div className="relative flex min-h-64 aspect-video items-center justify-center overflow-hidden rounded-2xl bg-brand-950">
        {stream ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="px-6 text-center text-white">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
              <CameraOff size={30} />
            </div>
            <p className="font-semibold">Camera is not active</p>
            <p className="mt-2 text-sm text-white/65">
              Start your camera to preview the student recognition area.
            </p>
          </div>
        )}

        {/* Framing guide: where a face should sit */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-6 sm:inset-10">
          <span className="absolute left-0 top-0 h-8 w-8 rounded-tl-2xl border-l-2 border-t-2 border-brand-300" />
          <span className="absolute right-0 top-0 h-8 w-8 rounded-tr-2xl border-r-2 border-t-2 border-brand-300" />
          <span className="absolute bottom-0 left-0 h-8 w-8 rounded-bl-2xl border-b-2 border-l-2 border-brand-300" />
          <span className="absolute bottom-0 right-0 h-8 w-8 rounded-br-2xl border-b-2 border-r-2 border-brand-300" />
        </div>

        {stream && (
          <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Camera active
          </div>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-danger/25 bg-danger-soft p-3 text-sm text-danger"
        >
          {error}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        {!stream ? (
          <Button onClick={startCamera} disabled={loading}>
            {loading ? (
              <LoaderCircle size={16} className="mr-2 animate-spin" />
            ) : (
              <Camera size={16} className="mr-2" />
            )}
            {loading ? 'Starting camera...' : 'Start camera'}
          </Button>
        ) : (
          <Button variant="outline" onClick={stopCamera}>
            <CameraOff size={16} className="mr-2" />
            Stop camera
          </Button>
        )}
      </div>

      <div className="flex items-start gap-2 text-xs text-muted">
        <ShieldCheck size={15} className="mt-0.5 shrink-0" />
        <p>
          Camera preview only. Video is not recorded, uploaded or used for
          facial recognition.
        </p>
      </div>
    </div>
  )
}
