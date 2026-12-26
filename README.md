# Home water films

Short how-to films for US homeowners about water emergencies and water heaters, and one for people starting a restoration company. Every picture is drawn from code (SVG, no camera and no
browser), timed to its spoken lines and encoded here by the `draw` workflow. The films are for the YouTube channel of
[WaterDamageRepair.Now](https://waterdamagerepair.now).

| Film | What it shows | More |
|---|---|---|
| `leak` | A water heater leaking from the bottom: what to shut off first, then where the water comes from | [waterdamagerepair.now/leak](https://waterdamagerepair.now/leak) |
| `shutoff` | Where the main water valve is and how each kind closes | [waterdamagerepair.now/shutoff](https://waterdamagerepair.now/shutoff) |
| `rheem`, `bradford`, `aosmith` | The date a water heater was made, read from its serial number | [waterdamagerepair.now/rheem](https://waterdamagerepair.now/rheem) |
| `warranty` | Whether a water heater is still under its maker's warranty | [waterdamagerepair.now/warranty](https://waterdamagerepair.now/warranty) |
| `awr` | The letter from American Water Resources | [waterdamagerepair.now/awr](https://waterdamagerepair.now/awr) |
| `kit` | What it costs to start a water damage restoration business | [waterdamagerepair.now/kit](https://waterdamagerepair.now/kit) |
| `calentador`, `gotera`, `llave` | In Spanish: a leaking water heater, rain through the ceiling, and where the main water valve is | [waterdamagerepair.now/calentador](https://waterdamagerepair.now/calentador) |

- `kit.js` draws: a gas and an electric heater, valves that turn, a breaker panel, a house cut open, labels, serial numbers taken apart.
- `scripts/<film>.js` is one film: its lines and its picture at every moment.
- `render.mjs` draws it: `node render.mjs leak stills`, `node render.mjs leak film`.

The narration is a synthetic voice. The code is under the MIT license. The fonts are Inter and IBM Plex Mono, under the SIL Open Font
License. WaterDamageRepair.Now is not affiliated with any water heater maker, American Water Resources, the IICRC or FEMA.
