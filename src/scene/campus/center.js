// Only a student who signs the register needs the event screens, stage actors
// and sparring effects. The normal theater keeps its timetable throughout.
export function buildCenter({ theater }) {
  let program;
  return {
    update(dt, playerPos, camera) {
      program?.update(dt, playerPos, camera);
    },
    async act(spot, context) {
      if (!theater || spot.kind !== 'center') return;
      program ??= (await import('./centerEvents.js')).createProgram(theater);
      return program.open(context);
    },
  };
}
