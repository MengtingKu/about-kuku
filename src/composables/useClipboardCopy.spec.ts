import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useClipboardCopy } from '@/composables/useClipboardCopy';

describe('useClipboardCopy composable', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('copies valid text and resets copied flag after timeout', async () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextMock },
      configurable: true,
    });

    const { hasCopied, copyErrorMessage, copyTextToClipboard } = useClipboardCopy(1500);

    const didSucceed = await copyTextToClipboard('polorbear520@gmail.com');

    expect(didSucceed).toBe(true);
    expect(writeTextMock).toHaveBeenCalledWith('polorbear520@gmail.com');
    expect(hasCopied.value).toBe(true);
    expect(copyErrorMessage.value).toBe('');

    vi.advanceTimersByTime(1500);
    expect(hasCopied.value).toBe(false);
  });

  it('rejects empty or whitespace-only text without calling clipboard', async () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextMock },
      configurable: true,
    });

    const { hasCopied, copyTextToClipboard } = useClipboardCopy();
    const didSucceed = await copyTextToClipboard('   ');

    expect(didSucceed).toBe(false);
    expect(hasCopied.value).toBe(false);
    expect(writeTextMock).not.toHaveBeenCalled();
  });

  it('handles clipboard permission rejection gracefully', async () => {
    const writeTextMock = vi.fn().mockRejectedValue(new Error('Permission denied'));
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextMock },
      configurable: true,
    });

    const { hasCopied, copyErrorMessage, copyTextToClipboard } = useClipboardCopy();
    const didSucceed = await copyTextToClipboard('polorbear520@gmail.com');

    expect(didSucceed).toBe(false);
    expect(hasCopied.value).toBe(false);
    expect(copyErrorMessage.value).not.toBe('');
  });
});
