# FinderToTabby

A [Raycast](https://www.raycast.com/) extension that opens [Tabby](https://tabby.sh/) terminal with the current Finder window's path as the working directory.

## Prerequisites

- macOS
- [Raycast](https://www.raycast.com/) installed
- [Tabby](https://tabby.sh/) installed

## Installation

```sh
npm install
```

## Development

```sh
npm run dev
```

This starts Raycast in development mode. The extension will be available in Raycast's command bar.

## Usage

1. Open a Finder window and navigate to any folder
2. Open Raycast and run the **Finder To Tabby** command
3. A new Tabby tab opens with the working directory set to the Finder path

## How It Works

The extension uses AppleScript to get the POSIX path of the frontmost Finder window, then launches Tabby with `--new-tab --cwd <path>` to open a new tab at that location.

## Scripts

| Command            | Description              |
| ------------------ | ------------------------ |
| `npm run dev`      | Start development server |
| `npm run build`    | Build the extension      |
| `npm run lint`     | Lint the code            |
| `npm run fix-lint` | Fix lint issues          |

## License

MIT
