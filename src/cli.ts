#!/usr/bin/env bun
import { Crust, execute } from 'crustjs'
import { didYouMean, help, version } from 'crustjs/extensions'
import pkg from '../package.json' with { type: 'json' }
import { foldCommand } from './commands/fold.ts'
import { initCommand } from './commands/init.ts'
import { listCommand } from './commands/list.ts'
import { openCommand } from './commands/open.ts'
import { removeCommand } from './commands/remove.ts'

const app = new Crust('work3', { description: pkg.description })
  .extend(help(), version(pkg.version), didYouMean())
  .add(initCommand, openCommand, listCommand, removeCommand, foldCommand)

await execute(app)
