// The field hand and newly opened character portraits share the current look.
// Only the draw range changes, leaving the skinned clothing and its shadows intact.
let hoodOn = true;

export function fitHood(geometry, hoodStart) {
  geometry.userData.hoodStart = hoodStart;
  geometry.setDrawRange(0, hoodOn ? geometry.index.count : hoodStart);
}

export function bindHeroControls(player, panelOpen, toast) {
  player.jogging = false;
  window.addEventListener('keydown', (e) => {
    if ((e.code !== 'KeyR' && e.code !== 'KeyH') || e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.defaultPrevented) return;
    if (!player.isEnabled() || panelOpen() || player.mode !== 'normal' || player.haul || player.route) return;
    if (e.target?.isContentEditable || e.target?.matches?.('input, textarea, select')) return;
    if (e.code === 'KeyH') {
      const cloth = player.mesh.real?.group.getObjectByName('real-clothes')?.geometry;
      if (cloth?.userData.hoodStart == null) return;
      hoodOn = !hoodOn;
      fitHood(cloth, cloth.userData.hoodStart);
      toast(hoodOn ? 'Hood on' : 'Hood off', '');
      return;
    }
    player.jogging = !player.jogging;
    toast(player.jogging ? 'Jogging · R to walk' : 'Walking · R to jog', '');
  });
}
