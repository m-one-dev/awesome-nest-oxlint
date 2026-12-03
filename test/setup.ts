import { RuleTester } from 'oxlint/plugins-dev';
import { describe, it } from 'vitest';

import type { IAwesomeNestRule } from '../src/index.js';

// The rules are written against typescript-eslint's types (src/utils/create-rule.ts), whose rule
// context oxlint's `Rule` type does not match; oxlint loads them by the shape the plugin publishes,
// so the tester takes them by that shape too. Type-only: nothing here runs.
declare module 'oxlint/plugins-dev' {
  interface RuleTester {
    run(
      ruleName: string,
      rule: IAwesomeNestRule,
      tests: RuleTester.TestCases,
    ): void;
  }
}

RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;
