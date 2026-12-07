#!/usr/bin/env node
import { Console, Effect } from 'effect'

import { greet } from './greet.ts'

// oxlint-disable-next-line rules/no-effect-runtime-run -- Top-level CLI entrypoint executes the greeting effect.
Effect.runSync(Console.log(greet()))
