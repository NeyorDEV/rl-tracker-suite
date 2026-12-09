// node scripts/test-i18n.js
const assert = require('assert');
const { tr, set } = require('../ui/i18n.js');

assert.strictEqual(tr('Réinitialiser la session'), 'Reset session');
assert.strictEqual(tr('  Raccourci : '), '  Shortcut: ');
assert.strictEqual(tr('VICTOIRES'), 'WINS');
assert.strictEqual(tr('Téléchargement : 42 %'), 'Downloading: 42 %');
assert.strictEqual(tr('3V – 1D'), '3W – 1L');
assert.strictEqual(tr('Déjà croisé · contre lui 2V-1D · avec lui 1V-0D · il y a 3 j'), 'Met before · against 2W-1L · with 1W-0L · 3 d ago');
assert.strictEqual(tr('2 matchs • Net : +18.0 MMR (2V - 0D)'), '2 matches • Net: +18.0 MMR (2W - 0L)');
assert.strictEqual(tr('Échec : Délai de synchronisation dépassé ou profil inaccessible.'), 'Failed: Sync timed out or profile unavailable.');
assert.strictEqual(tr('neyor.'), 'neyor.');
set('fr');
assert.strictEqual(tr('Réinitialiser la session'), 'Réinitialiser la session');
console.log('i18n ok');
