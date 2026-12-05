/**
 * Homepage compare table (SPEC §5.8). Facts copied from public/*-alternative/index.html.
 * value: true = ✓, false = ✗, string = text, null = "—" (unknown, NEEDS VERIFICATION C6).
 */
export const COMPARE_CHECKED = 'October 2026';

export const COMPARE_COLUMNS = [
  { key: 'ssr', name: 'Simple Screen Recorder', note: 'Free', brand: true },
  { key: 'loom', name: 'Loom', note: 'Free plan', href: '/loom-alternative/' },
  { key: 'ss', name: 'Screen Studio', note: 'Paid', href: '/screen-studio-alternative/' },
  { key: 'cap', name: 'Cap', note: 'Free plan', href: '/cap-alternative/' },
];

export const COMPARE_ROWS = [
  { label: 'Price', ssr: 'Free', loom: '$0 / month', ss: 'Paid subscription', cap: 'Free · Pro $12 / month' },
  { label: 'Runs on', ssr: 'Anywhere Chrome runs', loom: null, ss: 'macOS only', cap: 'macOS, Windows' },
  { label: 'Auto zoom on clicks', ssr: true, loom: false, ss: true, cap: true },
  { label: 'Recording length limit', ssr: 'No plan cap', loom: '5 minutes', ss: null, cap: '5-minute share links' },
  { label: 'Account needed', ssr: false, loom: true, ss: null, cap: 'For cloud sharing' },
  { label: 'Where recordings live', ssr: 'On your device', loom: 'Cloud storage', ss: null, cap: null },
  { label: 'Share by link', ssr: false, loom: true, ss: null, cap: true },
];
