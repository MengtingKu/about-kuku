export interface DocumentMetaPayload {
  readonly title: string;
  readonly description: string;
}

export function updateDocumentMetaEffect(payload: DocumentMetaPayload): void {
  if (typeof document === 'undefined') {
    return;
  }

  document.title = payload.title;

  const descriptionTag = document.querySelector<HTMLMetaElement>(
    'meta[name="description"]',
  );
  if (descriptionTag !== null) {
    descriptionTag.content = payload.description;
  }
}
