// Keep the two sign-in entry points in sync, including checkpoints preloaded by the demo.
function animateAuthEntrance(form) {
  const heading = form.firstElementChild;
  workspacePreparation.onVisible(() => {
    if (!form.isConnected || form.firstElementChild !== heading ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    form.getAnimations().find(animation => animation.id === 'auth-entrance')?.cancel();
    form.animate([
      {transform:'translateY(20px)', opacity:0},
      {transform:'translateY(0)', opacity:1}
    ], {id:'auth-entrance', duration:460, easing:'cubic-bezier(.2,.75,.2,1)'});
  });
}
