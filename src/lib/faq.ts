// Every FAQ on the site except the purchase questions on the Pricing page.
// Rendered by /faq. Keep in step with the README FAQ.
import { pricing } from '../site.config';
import { trialLength } from './trial';
const paid = pricing.mode === 'paid';

export interface FaqItem { q: string; a: string; cmd?: string; link?: { href: string; label: string } }
export interface FaqGroup { id: string; title: string; items: FaqItem[] }

export const faqGroups: FaqGroup[] = [
  {
    id: 'troubleshooting',
    title: 'Getting unstuck',
    items: [
      {
        q: 'I’m stuck behind the ward',
        a: 'Press your unlock shortcut (<kbd>⌘</kbd><kbd>⇧</kbd><kbd>U</kbd> by default) and use Touch ID, your Apple Watch, or your password. <kbd>⌘</kbd><kbd>⌥</kbd><kbd>Esc</kbd> → Force Quit Wardlume always works too; macOS reserves it, so no app can block it. For a no-password escape key, turn one on in <b>Settings → Advanced</b> (off by default).',
        link: { href: '/safety', label: 'Safety guide' },
      },
      {
        q: 'The setup window opens instead of the ward',
        a: 'Wardlume won’t cast a ward while a permission is missing, so it reopens the guided setup instead. macOS sometimes revokes permissions after an update: re-grant them in the setup window (or <b>System Settings → Privacy &amp; Security</b>), then use <b>Quit &amp; Reopen</b> when asked.',
        link: { href: '/docs/permissions', label: 'Permissions guide' },
      },
      {
        q: 'Apple Watch unlock doesn’t work',
        a: 'Open <b>Settings → Lock &amp; unlock → Unlock with Apple Watch</b> and follow the setup steps. Your watch must be on your wrist, unlocked, have a passcode, be signed in to the same Apple Account, and be enabled in <b>System Settings → Touch ID &amp; Password</b>. Then use <b>Send test to watch</b>.',
        link: { href: '/docs/unlocking', label: 'Unlocking guide' },
      },
      {
        q: 'macOS says “Wardlume is damaged”',
        a: 'It isn’t; macOS quarantines downloads that aren’t notarized yet. Install with Homebrew instead, or clear the flag once:',
        cmd: 'xattr -dr com.apple.quarantine /Applications/Wardlume.app',
      },
      {
        q: '“The ward used Clear glass”',
        a: 'You picked Live glass, but Screen Recording is off (or was turned off while you were away). The ward used the see-through Clear glass instead and stayed locked. Turn it back on in <b>System Settings → Privacy &amp; Security → Screen Recording</b>, or pick Clear glass in <b>Settings → Overview → Ward look</b>.',
      },
    ],
  },
  {
    id: 'how-it-works',
    title: 'How it works',
    items: [
      {
        q: 'Is my screen hidden while warded?',
        a: 'No, and that’s the point. The screen stays visible so anyone nearby can watch your agent work. Only <b>input</b> is locked. If you’d rather other monitors go dark, choose <b>Settings → Displays &amp; gestures → Other monitors → Black out</b>.',
      },
      {
        q: 'How is this different from the macOS lock screen?',
        a: 'The macOS lock screen hides your work behind the login window, and the display can go to sleep. Wardlume keeps everything <b>in full view</b> and your Mac awake, so you (and anyone nearby) can see the agent, build, or render carry on, while nobody can type into it.',
      },
      {
        q: 'Does it work with Claude Code, Codex, Cursor, …?',
        a: 'Yes. Wardlume doesn’t care what’s running. It locks input for the whole Mac while every app keeps working on screen, so any agent, build, render, or download carries on.',
      },
      {
        q: 'Will my Mac fall asleep while I’m away?',
        a: 'No. While the ward is up Wardlume holds a standard power assertion (the same mechanism as <code>caffeinate</code>), so the display and system don’t idle‑sleep. Closing the lid still ends the ward, on purpose.',
      },
      {
        q: paid ? 'How much does it cost?' : 'Is it free?',
        a: paid
          ? `Try every feature free for ${trialLength(pricing.paid.trialHours)}, no card needed. Then pay once: ${pricing.paid.price} for up to ${pricing.paid.macs} of your Macs, every update included. See <a href="/pricing">Pricing</a>.`
          : 'Yes, for any <b>noncommercial</b> use (personal, study, hobby, nonprofit). Commercial use needs a license. See <a href="/pricing">Pricing</a> and <a href="/terms">Terms</a>.',
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy & safety',
    items: [
      {
        q: 'Is Wardlume safe? Does it need Screen Recording?',
        a: '<b>No, not by default.</b> The default <b>Clear glass</b> ward is a see-through window: macOS draws your desktop beneath it and Wardlume never captures a pixel. Screen Recording is only for the optional <b>Live glass</b> look, and even then Wardlume can’t send what it sees anywhere. <b>macOS blocks the app from the internet</b>: it’s sandboxed with no network entitlement. Live glass captures only while the ward is up, straight to the GPU, and never saves frames. See <a href="/privacy">Privacy</a> for how to check it yourself.',
      },
      {
        q: 'Does Wardlume take photos of people?',
        a: 'Only if you turn on <b>Intruder photo</b> (off by default), and then only when someone <b>fails to unlock</b>: a wrong Touch ID until macOS gives up, or a wrong password. Never when they just cancel, and never covertly: the camera light always shows and the glass says “Failed unlocks are photographed”. Photos stay on your Mac (the app has no internet access) and are deleted after 30 days by default. See <a href="/docs/intruder-photo">Intruder photo</a>.',
      },
      {
        q: 'Does Wardlume collect any data?',
        a: 'The app collects nothing: no analytics, no accounts, and it can’t connect to the internet itself. Two small sandboxed helpers go online: the updater, only to fetch signed Wardlume updates, and the license helper, which sends only an anonymous ID for your Mac (plus your key when you activate). This website counts visits and clicks without cookies or anything personal; its videos load from YouTube only when you press play. See <a href="/privacy">Privacy</a>.',
      },
    ],
  },
  {
    id: 'install',
    title: 'Install & uninstall',
    items: [
      {
        q: 'How do I install it?',
        a: 'Download the installer from the <a href="/download">Download page</a> and open it, or use Homebrew. A guided setup then asks for Accessibility and Input Monitoring.',
      },
      {
        q: 'How do I update?',
        a: 'Wardlume updates itself: choose <b>Check for Updates…</b> from the menu-bar icon. With Homebrew you can also run <code>brew upgrade --cask wardlume</code>.',
      },
      {
        q: 'How do I uninstall?',
        a: 'First turn off <b>Settings → Automation → Launch at login</b>. Then run <code>brew uninstall --cask wardlume</code>, or quit Wardlume and drag it from Applications to the Trash.',
        link: { href: '/docs/uninstall', label: 'Update & uninstall guide' },
      },
    ],
  },
];
