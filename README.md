# game_0412

This repository contains a modular, browser-based board game engine written in vanilla JavaScript. The code is organized by feature areas to keep concerns separated and make the project easy to extend or reuse.

## Folder structure

```
js/
  board/          # DOM and layout logic for the game board
  combat/         # services that handle capturing mechanics
  core/           # central game classes (state, turn manager, engine)
  movement/       # coordinate helpers and movement rule calculations
  pieces/         # piece definitions and factories
  players/        # player class and creation utility
  selection/      # handles piece/target selection logic
  ui/             # user interface helpers (input, info panel)
  victory/        # rules for determining game winner

css/              # stylesheet for the board and UI

index.html        # entry HTML, loads `js/main.js` as ES module

```

Below is a more detailed description of each folder's purpose.

### js/board
- `BoardConfig.js` – board size and coordinate arrays
- `BoardBuilder.js` – create HTML grid and attach click handlers
- `BoardQuery.js` – helpers to lookup cells and piece elements
- `BoardRenderer.js` – place piece DOM elements based on state
- `BoardHighlighter.js` – highlight valid move cells

### js/combat
- `CaptureService.js` – logic for capturing enemy pieces when a move lands on them

### js/core
- `GameState.js` – central state object tracking players, selection, phase
- `TurnManager.js` – applies pending moves and advances to next player
- `GameEngine.js` – orchestrates input, moves, captures, UI updates

### js/movement
- `Coord.js` – convert between positions like "A1" and numeric coordinates
- `MovementRules.js` – check if a move direction/type is allowed
- `MovementService.js` – compute all valid destinations for a piece

### js/pieces
- `Piece.js` – base class for board pieces (id, symbol, ownership, rules)
- `PieceFactory.js` – factory for creating `Piece` instances from config

### js/players
- `Player.js` – represents a player and holds their pieces
- `PlayerFactory.js` – simple factory to create `Player` objects

### js/selection
- `SelectionService.js` – handles selecting a piece and marking a move target

### js/ui
- `InfoPanel.js` – wrapper to update information text shown to user
- `InputHandler.js` – listens for piece clicks and forwards ids

### js/victory
- `VictoryRules.js` – rules for determining if a player has won (king capture)

Each directory groups related functionality. Adding new features (e.g. additional piece types, AI, network play) can be done by introducing new modules in the appropriate folder without affecting unrelated code.
