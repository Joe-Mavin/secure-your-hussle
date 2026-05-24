DELETE FROM messages
WHERE expires_at < now() OR deleted_at IS NOT NULL;

DELETE FROM location_tokens
WHERE expires_at < now() OR revoked_at < now() - interval '24 hours';

DELETE FROM location_routes
WHERE expires_at < now()
AND NOT EXISTS (
  SELECT 1 FROM location_tokens WHERE location_tokens.route_id = location_routes.id
);

DELETE FROM refresh_sessions
WHERE expires_at < now()
OR revoked_at < now() - interval '24 hours';

UPDATE payments
SET provider_payload_ciphertext = NULL
WHERE expires_at < now()
AND provider_payload_ciphertext IS NOT NULL;

DELETE FROM sos_events
WHERE expires_at < now()
OR (resolved_at IS NOT NULL AND resolved_at < now() - interval '7 days');

DELETE FROM verification_claims
WHERE expires_at < now()
OR (status IN ('approved', 'rejected') AND created_at < now() - interval '30 days');
