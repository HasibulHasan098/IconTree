// icon-tree-animate@0.2.6's generic <Icon> references a global `React` without importing it, which
// breaks server rendering. Remove this shim once a release containing the fix is published.
import React from 'react';
(globalThis as { React?: typeof React }).React ??= React;
