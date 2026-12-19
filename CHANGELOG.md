# Changelog

## 0.1.10

- Added: `notificationTag` on every send option and on scheduled sends. A new notification replaces the visible one that has the same tag and alerts again. `notificationTagSilent: true` updates it quietly.

## 0.1.9

- Added: `conversationData({ id, senderName, senderId?, senderAvatarUrl?, title?, isGroup? })` returns the `data` keys that make the Abrova Push SDKs show a message chat-style (sender photo, one conversation together).

## 0.1.8

- Fixed: `scheduled.create()` / `update()` types now list every message field a send-now takes, plus `targetValues`. `targetType: 'broadcast'` is in the type; `'all'`, which the API rejected, is sent as `broadcast`.

## 0.1.7

- Added: `channelId` on every send option and on scheduled sends, so a message can pick a notification channel.
- Added: `channels.list()`, `channels.create()`, `channels.update()` and `channels.delete()` to manage notification channels from your server.

## 0.1.6

- Rate limits: when the API answers `429 Too Many Requests`, the request is retried after the wait it gives in `Retry-After` (up to 2 retries by default). New optional config: `maxRateLimitRetries` (0 turns retrying off) and `maxRetryWaitMs` (default 60000; a longer requested wait is not waited for). If the limit is still reached, the `AbrovaPushError` (status 429) now carries `retryAfter` in seconds.

## 0.1.5

- Added: optional `baseUrl` in the client config. It defaults to the Abrova Push API; a custom value must use `https://` (plain `http://` only for `localhost` / `127.0.0.1`).
- Docs: `apiKey` takes your project key (`ab_live_…`).

## 0.1.4

- Added: `receipts.list()` (paginated, filterable receipt log) and `receipts.analytics()` (totals, breakdowns, timeseries, top failure reasons).
- Added: `devices.listPage()`, `devices.filterOptions()`, `devices.unregister()` and `devices.reactivate()`. `devices.list()` is unchanged.
- Requests now send an `X-Abrova-SDK` header; `SDK_NAME` and `SDK_VERSION` are exported.
- `Date` query values are sent as ISO strings.

## 0.1.3

- Added `receipts` — per-device delivery receipts for messages you have sent. A send result counts what APNs, FCM or Web Push *accepted*, which is not the same as delivered; receipts carry the device, transport, failure reason, and whether the device confirmed receipt. Includes `getForMessage()`, `getMessageStats()` and action-button click counts.

## 0.1.2

- Added `segments.preview()` for dry-running filter sets before creating a segment. Returns the total match count and a sample of matching devices.
- `SegmentFilter` operators updated to match the backend: added `not_equals`, `not_contains`, `greater_than`, `less_than`, `not_in`, `exists`; removed the unsupported `starts_with`, `gt`, `lt`, `between`. `value` now also accepts `boolean`.

## 0.1.1

- `SendResult` gains an optional `reason?: 'no_recipients'` field. Set when the target had zero registered devices so the call can be distinguished from a real delivery failure without polling the message row.
- `WebhookEvent` union adds `'message.no_recipients'` (new event fired by the backend for the same case) and `'message.failed'` (the backend always emitted this event — it was missing from the published type).

Both changes are additive and backward compatible.

## 0.1.0

- Initial release.
