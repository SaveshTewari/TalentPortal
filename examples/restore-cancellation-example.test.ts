/**
 * Selected portfolio excerpt — Talent Portal (v0.8.0-portfolio-rc)
 * Derived from: src/restorePreview.test.ts (async cancellation-safety pattern)
 * Status: Curated, sanitised read-only excerpt. Not a standalone runnable package.
 * Copyright (c) 2026 Savesh Tewari. All rights reserved pending owner licensing approval.
 *
 * Pattern illustrated:
 *   When verifying encrypted backup restore previews, users may cancel or select a
 *   newer backup file while Web Crypto PBKDF2 derivation or SHA-256 hashing is still
 *   in flight. Deferred promises let tests resolve out-of-order async operations
 *   deterministically and prove that stale or cancelled previews can never publish
 *   or mutate the live workspace.
 *
 * Release context:
 *   The full source test suite (src/restorePreview.test.ts) executes 9 cancellation-
 *   safety cases (all 9/9 passed at v0.8.0-portfolio-rc).
 */

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (error: Error) => void;
  const promise = new Promise<T>((yes, no) => {
    resolve = yes;
    reject = no;
  });
  return { promise, resolve, reject };
}

// Illustrative Vitest test structure (imports omitted in showcase excerpt):
/*
it('prevents late publication after cancellation during authentication', async () => {
  const auth = deferred<DecryptedBackup>();
  vi.spyOn(backup, 'decryptBackup').mockReturnValueOnce(auth.promise);

  const preview = store.previewRestore(file, password);
  store.cancelRestore();
  auth.resolve(decoded);

  const result = await preview;
  await expect(store.confirmRestore()).rejects.toThrow(/No validated backup/);
  expect(await loadAll()).toEqual(live);
  expect(result).toBeNull();
});

it('invalidates an earlier request immediately, even while the replacement is still pending', async () => {
  const first = deferred<DecryptedBackup>();
  const second = deferred<DecryptedBackup>();
  vi.spyOn(backup, 'decryptBackup')
    .mockReturnValueOnce(first.promise)
    .mockReturnValueOnce(second.promise);

  const older = store.previewRestore(file, password);
  const newer = store.previewRestore(file, password);
  first.resolve(decoded);

  expect(await older).toBeNull();
  await expect(store.confirmRestore()).rejects.toThrow(/No validated backup/);

  store.cancelRestore();
  second.resolve(decoded);

  expect(await newer).toBeNull();
  expect(await loadAll()).toEqual(live);
});
*/

export { deferred };
