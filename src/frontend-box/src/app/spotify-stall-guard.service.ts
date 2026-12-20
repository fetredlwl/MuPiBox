// (fork "wishes") A Spotify track that does not start on the display's player: the SDK names it as playing, but its
// position stays at 0:00, without an error - seen with one track of an audio-drama album, again and again (and with
// the same track over the parents' phone, which got it going by "one back, one on"). The display does the same itself:
// a track standing at 0:00 for 8 s while it should play is loaded again through its neighbour, silent meanwhile, three
// times at most. Every case goes into the server's log. Switch: app › Bedienung am Display › "Hängenden Titel neu
// laden" (mupibox.spotifyStallRetry, on unless switched off).
import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { firstValueFrom } from 'rxjs'
import { environment } from 'src/environments/environment'
import { LogService } from './log.service'
import { SpotifyPlayerService } from './spotify-player.service'

/** a track standing at 0:00 - kept while it is the same one */
interface Watched {
  key: string
  name: string
  since: number
  tries: number
  gaveUp: boolean
}

@Injectable({
  providedIn: 'root',
})
export class SpotifyStallGuardService {
  private readonly CHECK_EVERY_MS = 2000
  // (a start over a slow WiFi needs a few seconds too: only a standstill clearly longer than that)
  private readonly STUCK_MS = 8000
  // (the place still counts as "at the start" up to here - the SDK reports a few hundred ms before the sound comes)
  private readonly START_MS = 1500
  private readonly MAX_TRIES = 3
  // (the neighbour plays this long before the way back - the SDK needs a moment to switch)
  private readonly SWITCH_MS = 1500
  private readonly CONFIG_FRESH_MS = 60000

  private watched: Watched | null = null
  private busy = false
  private enabled = true
  private enabledAt = 0

  constructor(
    private readonly spotifyPlayer: SpotifyPlayerService,
    private readonly http: HttpClient,
    private readonly logService: LogService,
  ) {
    // (only the kiosk's own player - the display's page opened in a browser elsewhere plays nothing)
    if (!this.spotifyPlayer.shouldUsePlayer()) return
    setInterval(() => {
      this.check().catch(() => {
        this.busy = false
      })
    }, this.CHECK_EVERY_MS)
  }

  private async check(): Promise<void> {
    if (this.busy || !this.spotifyPlayer.isPlayerReady()) return
    // (null: the playback is not on this player - a phone or another device plays)
    const state = await this.spotifyPlayer.getCurrentState()
    const track = state?.track_window?.current_track
    const stuckNow = !!state && !!track && !state.paused && state.position <= this.START_MS
    if (!stuckNow) {
      if (this.watched?.tries && state && !state.paused && (track?.uri || track?.id) === this.watched.key) {
        this.logService.log(`[Spotify SDK] Plays again after ${this.watched.tries} new start(s): ${this.watched.name}`)
      }
      this.watched = null
      return
    }
    const key = track.uri || track.id
    if (this.watched?.key !== key) {
      this.watched = { key, name: track.name, since: Date.now(), tries: 0, gaveUp: false }
      return
    }
    const watched = this.watched
    if (Date.now() - watched.since < this.STUCK_MS || watched.gaveUp) return
    if (!(await this.isEnabled())) {
      this.logService.warn(`[Spotify SDK] Track stands at 0:00: ${watched.name} - not started again (switched off)`)
      watched.gaveUp = true
      return
    }
    if (watched.tries >= this.MAX_TRIES) {
      this.logService.warn(
        `[Spotify SDK] Track stands at 0:00: ${watched.name} - given up after ${watched.tries} new starts`,
      )
      watched.gaveUp = true
      return
    }
    // "one back, one on" - or, for the first track, "one on, one back"; a single track has no neighbour
    const back = state.track_window.previous_tracks.length > 0 && !state.disallows?.skipping_prev
    const on = state.track_window.next_tracks.length > 0 && !state.disallows?.skipping_next
    if (!back && !on) {
      this.logService.warn(`[Spotify SDK] Track stands at 0:00: ${watched.name} - no track beside it to start it again`)
      watched.gaveUp = true
      return
    }
    watched.tries++
    this.logService.warn(
      `[Spotify SDK] Track stands at 0:00 for ${Math.round((Date.now() - watched.since) / 1000)} s: ${watched.name} - new start ${watched.tries}/${this.MAX_TRIES}`,
    )
    await this.startAgain(back)
    watched.since = Date.now()
  }

  /** the track again through its neighbour, the player silent meanwhile (the neighbour's first moment is not heard) */
  private async startAgain(back: boolean): Promise<void> {
    this.busy = true
    const volume = await this.spotifyPlayer.getVolume()
    try {
      await this.spotifyPlayer.setVolume(0)
      if (back) {
        await this.spotifyPlayer.previousTrack()
        await this.wait(this.SWITCH_MS)
        await this.spotifyPlayer.nextTrack()
      } else {
        await this.spotifyPlayer.nextTrack()
        await this.wait(this.SWITCH_MS)
        await this.spotifyPlayer.previousTrack()
      }
      await this.wait(this.SWITCH_MS)
    } finally {
      // (the box sets the loudness itself, not on this player: its volume is 1 - 0 here only if it was not readable)
      await this.spotifyPlayer.setVolume(volume > 0 ? volume : 1)
      this.busy = false
    }
  }

  /** the parents' switch, read again at most once a minute; unreadable: as it was */
  private async isEnabled(): Promise<boolean> {
    if (Date.now() - this.enabledAt < this.CONFIG_FRESH_MS) return this.enabled
    try {
      const config = await firstValueFrom(
        this.http.get<{ mupibox?: { spotifyStallRetry?: boolean } }>(`${environment.backend.apiUrl}/config`),
      )
      this.enabled = config?.mupibox?.spotifyStallRetry !== false
      this.enabledAt = Date.now()
    } catch {
      // keep the last answer
    }
    return this.enabled
  }

  private wait(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }
}
