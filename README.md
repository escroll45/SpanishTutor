# Mi tutor de español

Daily Spanish for someone who already understands and speaks it, and wants to read, write and spell it as well as they talk. About fifteen minutes a day: old mistakes and reviews first, then verb drill, one new skill, and a paragraph of your own. Every two sessions opens a chapter of a serial, *La ciudad que no mentía*.

There is no server, account, API key or AI. Progress is saved in the browser you use it in and goes nowhere else.

## Use it

Download the folder and open `index.html`. Keep using the same browser, and download a backup from **Cuaderno** now and then.

Dictation uses your device's Spanish voice. Without one, those questions are left out.

## Change it

Save a file, reload the page, and see what happened. Git remembers every version, so nothing can be ruined for good.

| To change... | Open |
|---|---|
| Colours, fonts, spacing | `css/estilo.css` (the list at the top) |
| Questions and explanations | `content/unidad-1.js` to `unidad-7.js` |
| The story, or add a chapter | `content/serial.js` |
| How often things come back, how long a session is | `REGLAS` at the top of `js/motor.js` |
| The verbs in the drills | `VERBOS` in `js/conjugador.js` |
| The screens | `js/app.js` |

`content/_formato.js` shows how to write each kind of question. Add new questions at the **end** of a skill's list: progress is stored by position, so inserting one in the middle mixes up the history of those after it.

With [Node](https://nodejs.org) installed (nothing else to install):

```
npm run check      # reads all the content and points out mistakes
npm test           # makes sure the program still works
npm run simulate   # plays months of practice with pretend students
```

`npm run check` tests marked verb answers against the conjugator. It can't tell whether a sentence sounds natural; ask someone who speaks Spanish.

The reasoning behind the method is in [docs/DESIGN.md](docs/DESIGN.md).
