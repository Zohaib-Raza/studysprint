const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** Postgres raises an error for a malformed uuid, so check ids from URLs first. */
export function isUuid(id: string): boolean {
  return UUID.test(id);
}
