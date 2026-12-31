export function pauseOtherSound(current: HTMLMediaElement) {
    for (const media of document.querySelectorAll<HTMLMediaElement>('audio, video')) {
        if (media !== current && !media.paused && !media.muted) media.pause();
    }
}
