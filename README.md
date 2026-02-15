# CommandReplay

CommandReplay records command executions and replays them deterministically with captured context.

## Features

- Record command + stdout/stderr + exit code
- Persist capture JSON with schema version
- Replay command in recorded cwd/environment subset

## Quick start

```bash
npm install
npm run build
node dist/cli.js record --cmd "npm test" --out session.capture.json
node dist/cli.js replay --file session.capture.json
```

## License

MIT
