'use strict'
// Compatibility entry point: the universal reader is now the released renderer.
// No draft or pilot clinical passages are injected into either build.
console.log('The former reader preview is retired. Regenerating the released reader.')
require('./apply-navigation.cjs')
