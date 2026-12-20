import { provideHttpClient } from '@angular/common/http'
import { provideHttpClientTesting } from '@angular/common/http/testing'
import { TestBed } from '@angular/core/testing'
import { LogService } from './log.service'
import { SpotifyPlayerService } from './spotify-player.service'
import { SpotifyStallGuardService } from './spotify-stall-guard.service'

// (fork "wishes") the display starts a track standing at 0:00 again - spotify-stall-guard.service.ts
describe('SpotifyStallGuardService', () => {
  const track = (id: string) => ({ id, uri: `spotify:track:${id}`, name: `Track ${id}` })
  let state: any
  let calls: string[]
  let player: any
  let guard: SpotifyStallGuardService
  let g: any

  const stateAt = (position: number, opts: { prev?: boolean; next?: boolean; paused?: boolean } = {}) => ({
    paused: opts.paused ?? false,
    position,
    disallows: {},
    track_window: {
      current_track: track('t8'),
      previous_tracks: opts.prev === false ? [] : [track('t7')],
      next_tracks: opts.next === false ? [] : [track('t9')],
    },
  })

  // one tick of the guard, the clock moved on by ms first
  const tickAndCheck = async (ms: number) => {
    jasmine.clock().tick(ms)
    await g.check()
  }

  beforeEach(() => {
    calls = []
    state = stateAt(0)
    player = {
      shouldUsePlayer: () => false, // no interval in the test: check() by hand
      isPlayerReady: () => true,
      getCurrentState: async () => state,
      getVolume: async () => 1,
      setVolume: async (v: number) => {
        calls.push(`volume ${v}`)
      },
      previousTrack: async () => {
        calls.push('previous')
      },
      nextTrack: async () => {
        calls.push('next')
      },
    }
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: SpotifyPlayerService, useValue: player },
        { provide: LogService, useValue: { log: () => {}, warn: () => {}, error: () => {} } },
      ],
    })
    guard = TestBed.inject(SpotifyStallGuardService)
    g = guard as any
    g.wait = () => Promise.resolve()
    jasmine.clock().install()
    jasmine.clock().mockDate(new Date(2026, 11, 20, 21, 55, 0))
    // the parents' switch as read just now
    g.enabled = true
    g.enabledAt = Date.now()
  })

  afterEach(() => jasmine.clock().uninstall())

  it('starts a track standing at 0:00 for 8 s again through the one before it, silent meanwhile', async () => {
    await tickAndCheck(0)
    await tickAndCheck(6000)
    expect(calls).toEqual([])
    await tickAndCheck(2000)
    expect(calls).toEqual(['volume 0', 'previous', 'next', 'volume 1'])
  })

  it('takes the one after it for the first track', async () => {
    state = stateAt(0, { prev: false })
    await tickAndCheck(0)
    await tickAndCheck(8000)
    expect(calls).toEqual(['volume 0', 'next', 'previous', 'volume 1'])
  })

  it('leaves a track alone that plays on, or that is paused', async () => {
    await tickAndCheck(0)
    state = stateAt(4000)
    await tickAndCheck(8000)
    state = stateAt(0, { paused: true })
    await tickAndCheck(2000)
    await tickAndCheck(8000)
    expect(calls).toEqual([])
  })

  it('gives up after three new starts', async () => {
    await tickAndCheck(0)
    for (let i = 0; i < 5; i++) await tickAndCheck(8000)
    expect(calls.filter((c) => c === 'previous').length).toBe(3)
  })

  it('does nothing when the parents switched it off', async () => {
    g.enabled = false
    await tickAndCheck(0)
    await tickAndCheck(8000)
    await tickAndCheck(8000)
    expect(calls).toEqual([])
  })

  it('does nothing for a single track', async () => {
    state = stateAt(0, { prev: false, next: false })
    await tickAndCheck(0)
    await tickAndCheck(8000)
    expect(calls).toEqual([])
  })
})
