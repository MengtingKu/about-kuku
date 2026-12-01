import { ref, type Ref } from 'vue';

export interface ClipboardCopyState {
  readonly hasCopied: Ref<boolean>;
  readonly copyErrorMessage: Ref<string>;
  readonly copyTextToClipboard: (rawText: string) => Promise<boolean>;
}

const DEFAULT_RESET_DELAY_MS = 2200;

export function useClipboardCopy(
  resetDelayMs: number = DEFAULT_RESET_DELAY_MS,
): ClipboardCopyState {
  const hasCopied = ref<boolean>(false);
  const copyErrorMessage = ref<string>('');
  let resetTimerId: ReturnType<typeof setTimeout> | null = null;

  const scheduleReset = (): void => {
    if (resetTimerId !== null) {
      clearTimeout(resetTimerId);
    }
    resetTimerId = setTimeout(() => {
      hasCopied.value = false;
      resetTimerId = null;
    }, resetDelayMs);
  };

  const copyTextToClipboard = async (rawText: string): Promise<boolean> => {
    const trimmedText = rawText.trim();
    if (trimmedText.length === 0) {
      hasCopied.value = false;
      return false;
    }

    try {
      await navigator.clipboard.writeText(trimmedText);
      hasCopied.value = true;
      copyErrorMessage.value = '';
      scheduleReset();
      return true;
    } catch {
      hasCopied.value = false;
      copyErrorMessage.value = '無法自動複製，請手動選取複製。';
      return false;
    }
  };

  return {
    hasCopied,
    copyErrorMessage,
    copyTextToClipboard,
  };
}
