import { describe, it, expect, vi } from 'vitest';
import { defaultSettings } from '@main/settings/defaults';

const loadSettings = vi.fn();
vi.mock('electron', () => ({ app: undefined, BrowserWindow: { getAllWindows: () => [] }, ipcMain: { handle: vi.fn() } }));
vi.mock('@main/settings', () => ({ loadSettings: () => loadSettings(), getGeminiKey: async () => null }));
vi.mock('@main/sessions/manager', () => ({ SessionManager: vi.fn() }));

describe('buildConfig', () => {
  it('uses the configured default language for transcription', async () => {
    const s = defaultSettings();
    loadSettings.mockResolvedValue({ ...s, whisper: { ...s.whisper, defaultLanguage: 'de' } });
    const { buildConfig } = await import('./sessions');
    expect((await buildConfig()).defaultLanguage).toBe('de');
  });

  it('defaults to Slovenian', async () => {
    loadSettings.mockResolvedValue(defaultSettings());
    const { buildConfig } = await import('./sessions');
    expect((await buildConfig()).defaultLanguage).toBe('sl');
  });
});
