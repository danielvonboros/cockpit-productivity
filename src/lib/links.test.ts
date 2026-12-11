// Läuft ohne Zusatzpaket: `yarn test` (Node führt TypeScript direkt aus)
import assert from 'node:assert/strict';
import test from 'node:test';
import { faviconSources } from './links.ts';

test('öffentliche Seite: erst die Seite selbst, dann der Icon-Dienst', () => {
  const [own, service] = faviconSources('https://www.notion.so/seite?x=1');
  assert.equal(own.src, 'https://www.notion.so/favicon.ico');
  assert.match(service.src, /^https:\/\/t3\.gstatic\.com\/faviconV2\?.*url=https%3A%2F%2Fwww\.notion\.so$/);
  // Die 16 px breite Weltkugel des Dienstes zählt nicht als Icon, ein 16 px breites Icon der Seite schon
  assert.ok(service.minWidth > 16 && own.minWidth <= 16);
});

test('lokale Adressen gehen nie an den Icon-Dienst', () => {
  for (const url of ['http://localhost:3000/', 'http://192.168.1.20/', 'http://[::1]:8080/', 'http://nas.local/', 'https://wiki.firma.lan/']) {
    assert.deepEqual(faviconSources(url).map((source) => source.src), [`${new URL(url).origin}/favicon.ico`], url);
  }
});
