import path from 'path'
import fs from 'fs'
import { loadEnvConfig } from '@next/env'

export interface IScriptParams {
    env: any
}

loadEnvConfig(process.cwd())

const runAsync = async () => {
        // find all scripts in subfolder
        const files = fs
            .readdirSync(path.join(__dirname, 'pre-build'))
            .filter(file => file.endsWith('.ts'))
            .sort()
        for (const file of files) {
            const { default: defaultFunc }: {
                default: (params: IScriptParams) => Promise<void> | void
            } = await import(`./pre-build/${file}`)
            console.log(`Running pre-build script '${file}'`)
            await defaultFunc({ env: process.env })
        }
    }

// Self-invocation async function
;(async () => {
    await runAsync()
})().catch(err => {
    console.error('SCRIPT RUNNER: pre-build failed')
    console.error(err)
    process.exitCode = 1
})
